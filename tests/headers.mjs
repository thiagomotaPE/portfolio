import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const base = new URL(process.argv[2]);
const local = ['localhost', '127.0.0.1', '[::1]'].includes(base.hostname);
if (!local) assert.equal(base.protocol, 'https:');

const enforce = 'content-security-policy';
const report = enforce + '-report-only';
const mode = process.argv[3] ?? 'enforce';
assert.ok(['enforce', 'report-only'].includes(mode));
const policy = mode === 'enforce' ? enforce : report;
const expected = {
  [policy]: "default-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'",
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
};

// JSON is a YAML subset. Keep the staging template readable without a YAML dependency.
const file = new URL('../docs/amplify/customHttp.yml', import.meta.url);
const { customHeaders } = JSON.parse(readFileSync(file, 'utf8'));
assert.equal(customHeaders.length, 1);
assert.equal(customHeaders[0].pattern, '**');
const configured = {};
for (const { key: name, value } of customHeaders[0].headers) {
  const key = name.toLowerCase();
  assert.ok(!Object.hasOwn(configured, key), 'Duplicate ' + name);
  configured[key] = value;
}
// Local Express enforces the same policy while staging starts in report-only.
const stagingPolicy = local && !process.argv[3] ? report : policy;
assert.ok(Object.hasOwn(configured, stagingPolicy), 'Missing ' + stagingPolicy);
if (stagingPolicy !== policy) {
  assert.ok(!Object.hasOwn(configured, policy));
  configured[policy] = configured[stagingPolicy];
  delete configured[stagingPolicy];
}
assert.deepEqual(configured, expected);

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
  if (path === '/') assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /\b(noindex|none)\b/i);
  assert.equal(response.headers.get(policy === enforce ? report : enforce), null);
  assert.deepEqual(headers, configured);
}
