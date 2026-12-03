import { createServer } from 'node:http';
import process from 'node:process';
import { links } from './links.mjs';

const FALLBACK_URL = process.env.FALLBACK_URL ?? 'https://www.spross.dev';
const PORT = Number(process.env.PORT ?? 3000);

const redirects = new Map(Object.entries(links));

export function buildDestination(link, search) {
  if (link.stripQueryParams || !search) return link.destination;
  const sep = link.destination.includes('?') ? '&' : '?';
  return link.destination + sep + search.slice(1);
}

export const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const code = decodeURIComponent(url.pathname.slice(1));

  if (code === 'healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, entries: redirects.size }));
  }

  if (!code) {
    res.writeHead(301, { Location: FALLBACK_URL });
    return res.end();
  }

  const link = redirects.get(code);
  if (!link) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Not found\n');
  }

  res.writeHead(302, { Location: buildDestination(link, url.search) });
  res.end();
});

if (import.meta.url === `file://${process.argv[1]}`) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`[shortlinks] listening on :${PORT}, ${redirects.size} entries, fallback ${FALLBACK_URL}`);
  });
}
