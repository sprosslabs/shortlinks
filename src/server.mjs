import process from 'node:process';
import { createApp, entries } from './app.mjs';

const FALLBACK_URL = process.env.FALLBACK_URL ?? 'https://www.spross.dev';
const PORT = Number(process.env.PORT ?? 3000);

createApp({ fallbackUrl: FALLBACK_URL }).listen(PORT, '0.0.0.0', () => {
  console.log(`[shortlinks] listening on :${PORT}, ${entries} entries, fallback ${FALLBACK_URL}`);
});
