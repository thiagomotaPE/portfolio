import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

for (const route of ['/', '/load/']) {
  test('Portuguese before hydration on ' + route, async () => {
    const file = new URL('../dist/portfolio/browser' + route + 'index.html', import.meta.url);
    const html = await readFile(file, 'utf8');
    assert.match(html, /<html\b[^>]* lang="pt-br"/);
    assert.match(html, /<title>Thiago Mota \| Engenheiro de software<\/title>/);
    assert.match(html, /<meta name="description" content="Conheça os projetos,/);
    assert.match(html, /<header\b/);
    assert.equal(/<footer\b/.test(html), route === '/');
    const robots = html.match(/<meta\b[^>]*name="robots"[^>]*>/g) ?? [];
    if (route === '/') {
      assert.equal(robots.length, 0);
      const heading = html.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1];
      assert.equal(heading?.replace(/<[^>]+>/g, ""), "Thiago Mota");
      for (const id of ['home', 'about', 'skills', 'projects', 'experience', 'contact']) {
        assert.ok(html.includes('id="' + id + '"'), id);
        assert.ok(html.includes('href="#' + id + '"'), id);
      }
    } else {
      assert.equal(robots.length, 1);
      assert.match(robots[0], /content="noindex"/);
      assert.match(html, /<img\b[^>]*src="[^"]+"/);
    }
  });
}
