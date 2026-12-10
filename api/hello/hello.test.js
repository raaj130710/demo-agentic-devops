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

test('GET /hello returns 200 and a greeting', async () => {
  const res = await fetch(`${base}/hello`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { message: 'hello world' });
});

test('unknown path returns 404', async () => {
  const res = await fetch(`${base}/does-not-exist`);
  await res.arrayBuffer();
  assert.equal(res.status, 404);
});
