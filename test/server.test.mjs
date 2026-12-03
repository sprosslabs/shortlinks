import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApp } from '../src/app.mjs';

const server = createApp({ fallbackUrl: 'https://www.spross.dev' });

let base;
before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const get = (path) => fetch(base + path, { redirect: 'manual' });

// Targets as Payload served them on 2026-12-03, before the move.
const expected = {
  suedfrankreich: 'https://form.fillout.com/t/vPKjEuRee9us?campaign=suedfrankreich&utm_source=postkarte&utm_medium=print&utm_campaign=suedfrankreich',
  finnland: 'https://form.fillout.com/t/vPKjEuRee9us?campaign=finnland&utm_source=postkarte&utm_medium=print&utm_campaign=finnland',
  mallorca: 'https://form.fillout.com/t/vPKjEuRee9us?campaign=mallorca&utm_source=postkarte&utm_medium=print&utm_campaign=mallorca',
  portugal: 'https://form.fillout.com/t/vPKjEuRee9us?campaign=portugal&utm_source=postkarte&utm_medium=print&utm_campaign=portugal',
  spanien: 'https://form.fillout.com/t/vPKjEuRee9us?campaign=spanien&utm_source=postkarte&utm_medium=print&utm_campaign=spanien',
  schweden: 'https://form.fillout.com/t/vPKjEuRee9us?campaign=schweden&utm_source=postkarte&utm_medium=print&utm_campaign=schweden'
};

test('postcard codes answer 302 to the same targets as before', async () => {
  for (const [code, target] of Object.entries(expected)) {
    const res = await get(`/${code}`);
    assert.equal(res.status, 302, code);
    assert.equal(res.headers.get('location'), target, code);
  }
});

test('query params are appended', async () => {
  const res = await get('/mallorca?x=1');
  assert.equal(res.headers.get('location'), `${expected.mallorca}&x=1`);
});

test('malformed escape is 404, not a crash', async () => {
  assert.equal((await get('/%E0')).status, 404);
  assert.equal((await get('/healthz')).status, 200);
});

test('unknown code is 404, root goes to the fallback, healthz is ok', async () => {
  assert.equal((await get('/nope')).status, 404);
  const root = await get('/');
  assert.equal(root.status, 301);
  assert.equal(root.headers.get('location'), 'https://www.spross.dev');
  const health = await get('/healthz');
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { ok: true, entries: 6 });
});
