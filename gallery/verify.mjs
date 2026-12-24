import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { paths, origin, prefix, github } from './view.mjs'
const cases = JSON.parse(await readFile(new URL('catalog.json', import.meta.url), 'utf8'))
const dist = new URL('../dist/', import.meta.url)
const urls = new Set(
  [false, true].flatMap((ar) => ['', ...cases.map((c) => c.slug)].map((s) => paths(ar, s))),
)
test('Each case has a distinct ID, a bilingual walkthrough and captured states', () => {
  assert.equal(cases.length, 12)
  assert.deepEqual(
    cases.map((c) => c.id),
    Array.from({ length: 12 }, (_, i) => i + 1),
  )
  assert.equal(urls.size, 26)
  for (const track of ['rtl', 'repair', 'accessibility'])
    assert.equal(cases.filter((c) => c.track === track).length, 4)
  for (const c of cases) {
    assert.equal(c.repo, github + '/' + c.slug)
    assert.equal(new URL(c.demo).hostname, new URL(origin).hostname)
    assert.equal(new Set(c.frames.map((f) => f.id)).size, c.frames.length)
    for (const key of ['before', 'after', 'mobile', 'overview'])
      assert.ok(c.frames.some((f) => f.id === key))
    for (const f of c.frames) assert.ok(f.width > 0 && f.height > 0)
    for (const pair of [
      c.title,
      c.ask,
      c.decision,
      c.reason,
      c.scope,
      c.check,
      c.metric,
      ...c.frames.flatMap((f) => [f.caption, f.label]),
    ]) {
      assert.equal(pair.length, 2)
      assert.ok(pair[0].length > 0 && pair[1].length > 0)
    }
  }
})
for (const ar of [false, true]) {
  for (const c of [null, ...cases]) {
    const slug = c?.slug || ''
    const url = paths(ar, slug)
    test('Static links, language, metadata and content for ' + url, async () => {
      const file = new URL(url.slice(prefix.length) + 'index.html', dist)
      const html = await readFile(file, 'utf8')
      assert.ok(html.match(/<title>([^<]+)<\/title>/)[1].length <= 62)
      assert.ok(html.match(/<meta name="description" content="([^"]+)"/)[1].length <= 160)
      assert.ok(html.includes(ar ? '<html lang="ar" dir="rtl">' : '<html lang="en" dir="ltr">'))
      assert.equal((html.match(/<h1>/g) || []).length, 1)
      assert.ok(html.includes('rel="canonical" href="' + origin + url + '"'))
      assert.ok(html.includes('href="' + paths(!ar, slug) + '"'))
      assert.ok(html.includes('href="' + origin + paths(!ar, slug) + '"'))
      assert.doesNotMatch(html, /undefined|\[object Object\]|localhost|127\.0\.0\.1/)
      for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        if (href.startsWith('#')) {
          assert.ok(html.includes('id="' + href.slice(1) + '"'), href)
          continue
        }
        if (!href.startsWith(prefix)) continue
        const dest = new URL(href, origin)
        if (dest.pathname.startsWith(prefix + 'assets/')) {
          assert.ok((await stat(new URL(dest.pathname.slice(prefix.length), dist))).size > 0, href)
        } else assert.ok(urls.has(dest.pathname), href)
      }
      if (!c) {
        assert.equal((html.match(/data-track="/g) || []).length, cases.length)
        for (const item of cases) assert.ok(html.includes(paths(ar, item.slug)))
      } else {
        for (const f of c.frames)
          assert.ok(html.includes(origin + '/' + c.slug + '/media/' + f.id + '.png'))
        assert.ok(html.includes(c.repo + '/blob/main/' + c.source + c.lines))
        assert.ok(html.includes(c.repo + '#verification'))
        assert.equal((html.match(/data-frame="/g) || []).length, c.frames.length)
      }
    })
  }
}
