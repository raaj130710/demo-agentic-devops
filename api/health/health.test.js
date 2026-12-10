const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('../../server');

let server;
let base;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

test('GET /health returns 200 and status ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await res.json(), { status: 'ok' });
});

test('POST /health returns 405', async () => {
  const res = await fetch(`${base}/health`, { method: 'POST' });
  await res.arrayBuffer();
  assert.equal(res.status, 405);
});
