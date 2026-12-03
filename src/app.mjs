import { createServer } from 'node:http';
import { links } from './links.mjs';

const redirects = new Map(Object.entries(links));

export function buildDestination(link, search) {
  if (link.stripQueryParams || !search) return link.destination;
  const sep = link.destination.includes('?') ? '&' : '?';
  return link.destination + sep + search.slice(1);
}

export function createApp({ fallbackUrl }) {
  return createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    let code;
    try {
      code = decodeURIComponent(url.pathname.slice(1));
    } catch {
      code = null;
    }

    if (code === 'healthz') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true, entries: redirects.size }));
    }

    if (code === '') {
      res.writeHead(301, { Location: fallbackUrl });
      return res.end();
    }

    const link = code === null ? undefined : redirects.get(code);
    if (!link) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found\n');
    }

    res.writeHead(302, { Location: buildDestination(link, url.search) });
    res.end();
  });
}

export const entries = redirects.size;
