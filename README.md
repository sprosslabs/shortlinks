# shortlinks

Tiny zero-dependency Node redirect service for **go.spross.dev**.

Serves the fixed list in `src/links.mjs` as 302 redirects, so a changed destination reaches devices that followed the link before (a 301 is cached by browsers). The list changes by PR; a merge deploys. Printed postcards point at these codes: never remove or rename one that went to print.

Until 2026-12-03 the links lived in Payload CMS (`/api/shortlinks`) and were fetched every 5 minutes; they moved here when Payload was retired.

## Routes

- `GET /<code>` → 302 to the destination (preserves query params unless `stripQueryParams: true`)
- `GET /healthz` → JSON `{ ok, entries }`
- `GET /` → 301 to `FALLBACK_URL` (default `https://www.spross.dev`)
- Anything else → 404

## Env vars

| Variable       | Default                  |
| -------------- | ------------------------ |
| `FALLBACK_URL` | `https://www.spross.dev` |
| `PORT`         | `3000`                   |

## Local dev

```bash
npm run dev
npm test
```

## Deploy

Dokploy app in the `spross` project. Dockerfile is the build type. Domain `go.spross.dev` points at the Hetzner edge.
