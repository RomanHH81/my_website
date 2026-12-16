import test from 'node:test';
import assert from 'node:assert/strict';
import { isProjectOnline } from '../src/lib/projectAvailability.ts';

test('missing or invalid links do not appear and are not requested', async () => {
  const unexpected = async () => assert.fail('invalid link must not be fetched');
  for (const url of [undefined, '', '  ', '#', 'mailto:test@example.org', '/relative']) assert.equal(await isProjectOnline(url, unexpected), false);
});
test('only successful demos are displayed', async () => {
  for (const status of [200, 204, 401, 403, 404, 410, 500, 502, 503]) {
    const result = await isProjectOnline('https://demo.example.org', async () => new Response(null, { status }));
    assert.equal(result, status < 300, `HTTP ${status}`);
  }
});
test('network failures hide a demo', async () => {
  assert.equal(await isProjectOnline('https://demo.example.org', async () => { throw new Error('offline'); }), false);
});
test('HEAD rejection falls back to GET with the same limited cache interval', async () => {
  const methods = [];
  assert.equal(await isProjectOnline('https://demo.example.org', async (_url, init) => {
    methods.push(init.method);
    assert.equal(init.next.revalidate, 60);
    assert.ok(init.signal instanceof AbortSignal);
    return new Response(null, { status: init.method === 'HEAD' ? 405 : 200 });
  }), true);
  assert.deepEqual(methods, ['HEAD', 'GET']);
});
