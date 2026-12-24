import { mkdir, readFile, writeFile, copyFile, cp } from 'node:fs/promises'
import { github, origin, prefix, paths, meta, render } from './view.mjs'

const local = (file) => new URL(file, import.meta.url)
const cases = JSON.parse(await readFile(local('catalog.json'), 'utf8'))
const dest = local('../dist/')
const assets = prefix + 'assets/'
const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
const pageUrl = (slug, ar) => origin + paths(ar, slug)
const pathsBuilt = []
await mkdir(new URL('assets/', dest), { recursive: true })
await cp(local('art/'), new URL('assets/art/', dest), { recursive: true })
for (const file of ['style.css', 'client.mjs'])
  await copyFile(local(file), new URL('assets/' + file, dest))
for (const ar of [false, true]) {
  for (const slug of ['', ...cases.map((c) => c.slug)]) {
    if (slug && !/^[a-z0-9-]+$/.test(slug)) throw Error('Invalid project slug')
    const lang = ar ? 'ar' : 'en',
      t = (en, arabic) => (ar ? arabic : en)
    const { title, description } = meta(cases, slug, ar)
    const destURL = pageUrl(slug, ar)
    const hero = assets + 'art/share-' + (slug || 'ethan') + '.png'
    const html = `<!doctype html>
<html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${destURL}">
  <link rel="alternate" hreflang="en" href="${pageUrl(slug, false)}">
  <link rel="alternate" hreflang="ar" href="${pageUrl(slug, true)}">
  <link rel="alternate" hreflang="x-default" href="${pageUrl(slug, false)}">
  <link rel="icon" type="image/svg+xml" href="${assets}art/mark.svg">
  <meta name="theme-color" content="#07162b">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${destURL}">
  <meta property="og:site_name" content="Ethan at VerisMetric">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${ar ? 'ar_SA' : 'en_US'}">
  <meta property="og:image" content="${origin + hero}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="${assets}style.css">
  <script type="module" src="${assets}client.mjs"></script>
</head>
<body class="vb-shell">
  <a class="vb-skip" href="#content">${t('Skip to content', 'انتقل إلى المحتوى')}</a>
  <header class="vb-shell-top">
    <div class="vb-wrap">
      <a class="vb-wordmark" href="${paths(ar)}" dir="ltr"><img src="${assets}art/mark.svg" alt="" width="36" height="36">VerisMetric</a>
      <nav aria-label="${t('Main navigation', 'التنقل الرئيسي')}">
        <a href="${paths(ar)}#cases">${t('Projects', 'المشاريع')}</a>
        <a href="${github}">GitHub</a>
        <a data-other-lang rel="alternate" hreflang="${ar ? 'en' : 'ar'}" lang="${ar ? 'en' : 'ar'}" dir="auto" href="${paths(!ar, slug)}">${t('العربية', 'English')}</a>
      </nav>
    </div>
  </header>
  <main id="content">${render({ cases, slug, ar })}</main>
  <footer class="vb-shell-foot">
    <div class="vb-wrap"><span>${t('Ethan at VerisMetric · Independent engineering examples', 'إيثان في VerisMetric · أمثلة هندسية مستقلة')}</span>
      <nav aria-label="${t('Contact and source', 'التواصل والكود')}">
        <a href="${github}/ethanchen7vm/tree/main/gallery">${t('Portfolio source', 'كود الموقع')}</a>
        <a href="mailto:ethan@verismetric.com" dir="ltr">ethan@verismetric.com</a>
      </nav>
    </div>
  </footer>
</body></html>`
    const dir = new URL(paths(ar, slug).slice(prefix.length), dest)
    await mkdir(dir, { recursive: true })
    await writeFile(new URL('index.html', dir), html + '\n')
    pathsBuilt.push(destURL)
  }
}
await writeFile(
  new URL('sitemap.xml', dest),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pathsBuilt.map((url) => '<url><loc>' + url + '</loc></url>').join('\n') +
    '\n</urlset>\n',
)
await writeFile(new URL('.nojekyll', dest), '')
console.log(pathsBuilt.length, 'HTML pages built for', origin + prefix)
