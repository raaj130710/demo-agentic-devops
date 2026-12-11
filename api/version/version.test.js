const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('../../server');
const { version } = require('../../package.json');

let server;
let base;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

test('GET /version returns 200 and the version in package.json', async () => {
  const res = await fetch(`${base}/version`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await res.json(), { version });
});

test('POST /version returns 405', async () => {
  const res = await fetch(`${base}/version`, { method: 'POST' });
  await res.arrayBuffer();
  assert.equal(res.status, 405);
});
