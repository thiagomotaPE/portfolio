import assert from 'node:assert/strict';

const base = new URL(process.argv[2]);
if (!['localhost', '127.0.0.1', '[::1]'].includes(base.hostname)) {
  assert.equal(base.protocol, 'https:');
}

const expected = {
  'content-security-policy': "default-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'",
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
};

for (const path of ['/', '/load']) {
  const response = await fetch(new URL(path, base), { redirect: 'manual' });
  const html = await response.text();
  const headers = Object.fromEntries(Object.keys(expected).map(key => [key, response.headers.get(key)]));
  const robots = html.match(/<meta\b[^>]*name="robots"[^>]*>/gi) ?? [];
  console.log(path, response.status, headers, robots);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/html\b/i);
  assert.equal(robots.length, path === '/load' ? 1 : 0);
  if (robots.length) assert.match(robots[0], /content="noindex"/i);
  if (!Object.keys(expected).every(key => headers[key] === expected[key])) process.exitCode = 1;
}
