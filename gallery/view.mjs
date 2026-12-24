/** Static markup shared by the Pages portfolio and the main VerisMetric site.
 * All narrative content lives in catalog.json. Links are selected at build time.
 */
export const github = 'https://github.com/ethanchen7vm'
export const origin = 'https://ethanchen7vm.github.io'
export const prefix = '/ethanchen7vm/'
export const tracks = {
  rtl: ['Arabic & RTL', 'العربية واتجاه الواجهة'],
  repair: ['AI app repair', 'إصلاح تطبيقات الذكاء الاصطناعي'],
  accessibility: ['Accessibility', 'إمكانية الوصول'],
}
const safe = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
const iso = (s) => `<bdi dir="ltr">${safe(s)}</bdi>`
const id = (n) => String(n).padStart(2, '0')
const arrows = {
  out: 'M6 18 18 6M7 6h11v11',
  next: 'M3 12h18M14 5l7 7-7 7',
  prev: 'M21 12H3M10 5l-7 7 7 7',
  down: 'M12 3v18m-7-7 7 7 7-7',
  open: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  close: 'M5 5l14 14M19 5 5 19',
  compare: 'M10 5H3v14h7M14 5h7v14h-7M12 2v20',
  code: 'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  play: 'M6 4v16l14-8z',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  tick: 'M3 12l6 6 12-12',
  zoom: 'M17 17l5 5M6 10h8M10 6v8M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
}
function icon(which) {
  return `<svg aria-hidden="true" class="vb-icon vb-${which}" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${arrows[which]}"/></svg>`
}
export function paths(ar, slug = '', site = false) {
  const root = site ? (ar ? '/ar/work/' : '/work/') : prefix + (ar ? 'ar/' : '')
  return root + (slug ? slug + '/' : '')
}
export function meta(cases, slug = '', ar = false) {
  const c = cases.find((c) => c.slug === slug)
  const ix = ar ? 1 : 0
  const total = cases.reduce((n, c) => n + c.frames.length, 0)
  if (slug && !c) throw Error('Unknown project ' + slug)
  return {
    title: c
      ? c.product + ' · ' + c.shortTitle[ix] + ' | VerisMetric'
      : ar
        ? 'أعمال هندسية تفاعلية من إيثان | VerisMetric'
        : '12 interactive engineering case studies | Ethan at VerisMetric',
    description: c
      ? c.summary[ix]
      : ar
        ? `استكشف ${cases.length} مثالًا عمليًا للواجهات العربية وإصلاح التطبيقات وإمكانية الوصول. جرّب العروض وراجع الكود والاختبارات و${total} لقطة مشروحة.`
        : `Explore ${cases.length} working examples of Arabic RTL, AI app repair and accessibility. Try each demo, inspect the code and follow ${total} annotated screenshots.`,
  }
}
export function render({ cases, slug = '', ar = false, site = false, section = 'page' }) {
  const ix = ar ? 1 : 0,
    t = (a, b) => (ar ? b : a),
    v = (pair) => safe(pair[ix])
  const url = (name = '') => paths(ar, name, site)
  const assets = site ? '/work-media/' : prefix + 'assets/'
  const art = (name) => assets + 'art/' + name
  const media = (c, f) =>
    site
      ? assets + 'screens/' + c.slug + '/' + f.id + '.png'
      : origin + '/' + c.slug + '/media/' + f.id + '.png'
  const demo = (c) => safe(ar ? c.demoAr : c.demo)
  const live = (c) =>
    c.track === 'repair' ? t('Try simulation', 'جرّب المحاكاة') : t('Live demo', 'جرّب العرض')
  const label = (txt, ic = 'out') => `${txt} ${icon(ic)}`
  const contact = (c) =>
    site
      ? '/contact/' +
        (c
          ? '?service=' +
            { rtl: 'rtl', repair: 'ai', accessibility: 'accessibility-waitlist' }[c.track] +
            '&amp;case=' +
            c.slug +
            (ar ? '&amp;lang=ar' : '')
          : ar
            ? '?lang=ar'
            : '')
      : 'mailto:ethan@verismetric.com' +
        (c ? '?subject=' + encodeURIComponent(c.product + ' | VerisMetric') : '')
  const shots = cases.reduce((n, c) => n + c.frames.length, 0)
  const checks = cases.reduce((n, c) => n + c.checks, 0)
  const single = cases.find((c) => c.slug === slug)
  if (slug && !single) throw Error('Unknown project ' + slug)
  const featured = [4, 7, 10].map((n) => cases.find((c) => c.id === n))
  function openLinks(c, cls = '') {
    return `<div class="vb-actions ${cls}">
      <a class="vb-button vb-bright" data-vm-track="work_demo" data-vm-location="${c.slug}" href="${demo(c)}">${icon('play')} ${live(c)}</a>
      <a class="vb-button vb-outline" href="${c.repo}" data-vm-track="work_source" data-vm-location="${c.slug}">${icon('code')} ${t('Source code', 'الكود المصدري')}</a>
    </div>`
  }
  function card(c, priority = false) {
    return `<article class="vb-card" data-track="${c.track}" style="--vb-accent:${c.accent}">
        <a class="vb-card-main" href="${url(c.slug)}" data-vm-track="work_case" data-vm-location="${c.slug}">
          <div class="vb-cover"><img src="${art(c.slug + '.svg')}" width="1280" height="578" alt="" decoding="async" ${priority ? '' : 'loading="lazy"'}></div>
          <div class="vb-card-copy">
            <div class="vb-card-meta"><span>${iso(id(c.id))} &nbsp; / &nbsp; ${v(tracks[c.track])}</span><span>${c.frames.length} ${t('screens', 'لقطات')}</span></div>
            <h3>${iso(c.product)} ${icon('next')}</h3>
            <p>${v(c.title)}</p>
          </div>
        </a>
        <div class="vb-card-bottom">
          <a href="${demo(c)}" data-vm-track="work_demo" data-vm-location="${c.slug}" aria-label="${live(c)} · ${safe(c.product)}">${label(live(c))}</a>
          <a href="${c.repo}" data-vm-track="work_source" data-vm-location="${c.slug}" aria-label="GitHub · ${safe(c.product)} · ${t('Source code', 'الكود المصدري')}">GitHub ${icon('out')}</a>
        </div>
      </article>`
  }
  function heading(eyebrow, title, txt = '') {
    return `<div class="vb-section-title"><div><span class="vb-kicker">${eyebrow}</span><h2>${title}</h2></div>${txt ? `<p>${txt}</p>` : ''}</div>`
  }
  function stage() {
    return `<div class="vb-stage" data-stage>
      <div class="vb-stage-art" aria-hidden="true"></div>
      <div class="vb-screen-stack">
        ${featured
          .map(
            (
              c,
              i,
            ) => `<a class="vb-screen" data-feature="${i}" href="${url(c.slug)}" ${i ? 'hidden' : ''}>
           <img src="${art(c.slug + '.png')}" alt="${safe(c.product)}" width="1500" height="834" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
           <span class="vb-stage-result"><strong>${v(c.metric)}</strong><span>${label(t('View case', 'عرض المثال'), 'next')}</span></span>
         </a>`,
          )
          .join('')}
      </div>
      <div class="vb-switch vb-js" role="group" aria-label="${t('Featured cases', 'أمثلة مختارة')}">
        ${featured.map((c, i) => `<button type="button" data-feature-select="${i}" aria-pressed="${i === 0}" style="--vb-accent:${c.accent}"><span>${iso(id(c.id))}</span>${iso(c.product)}</button>`).join('')}
      </div>
    </div>`
  }
  function intro() {
    const stats = [
      [cases.length, t('Live projects', 'مشروعًا تفاعليًا')],
      [shots, t('Annotated screens', 'لقطة مشروحة')],
      [checks, t('Recorded browser checks', 'اختبار متصفح مسجّل')],
    ]
    return `<section class="vb-dark vb-intro">
      <div class="vb-wrap">
        <div class="vb-hero-layout">
          <div class="vb-hero-copy">
            <div class="vb-kicker"><i></i>${t('Engineering portfolio &nbsp; / &nbsp; Ethan', 'أعمال إيثان الهندسية')}</div>
            <h1>${t('See the fix<br><em>in action.</em>', 'شاهد الإصلاح<br><em>وجرّبه بنفسك.</em>')}</h1>
            <p>${t('Switch languages with a full cart. Replay a payment. Recover a form using only the keyboard. Try the fixes and see the code behind them.', 'بدّل اللغة وسلّتك ممتلئة، أو أعد إرسال إشعار دفع، أو صحّح نموذجًا بلوحة المفاتيح وحدها. جرّب الإصلاحات وراجع الكود الذي يحقّقها.')}</p>
            <div class="vb-actions"><a class="vb-button vb-bright" href="#cases">${label(t('Explore all 12', 'تصفّح الأمثلة الـ 12'), 'down')}</a>
            <a class="vb-text" href="${github}">${label(t('Ethan on GitHub', 'إيثان على GitHub'))}</a></div>
          </div>
          ${stage()}
        </div>
        <dl class="vb-stats">${stats.map(([n, name]) => `<div><dt>${name}</dt><dd>${iso(n)}</dd></div>`).join('')}</dl>
      </div>
    </section>`
  }
  function index() {
    const byTrack = Object.keys(tracks)
    return `${intro()}
    <section class="vb-wrap vb-library" id="cases">
      ${heading(t('01 – 12 &nbsp; / &nbsp; Project index', '١٢ مثالًا &nbsp; / &nbsp; دليل المشاريع'), t('Choose a case.', 'اختر مثالًا.'), t('Each example uses synthetic data. Four app repairs run as simulations online, with a separate Node.js and SQLite service you can test locally.', 'تستخدم الأمثلة بيانات تجريبية. تعمل أمثلة إصلاح التطبيقات الأربعة كمحاكاة على الويب، ولكل منها خدمة منفصلة مبنية على Node.js وSQLite للاختبار محليًا.'))}
      <div class="vb-tools vb-js"><div class="vb-filters" role="group" aria-label="${t('Filter by discipline', 'تصفية حسب المجال')}">
        ${['all', ...byTrack].map((k) => `<button type="button" data-filter="${k}" aria-pressed="${k === 'all'}">${k === 'all' ? t('All projects', 'كل المشاريع') : v(tracks[k])} <span>${k === 'all' ? cases.length : cases.filter((c) => c.track === k).length}</span></button>`).join('')}
      </div><span class="vb-result" role="status" data-result>${cases.length} / ${cases.length}</span></div>
      <div class="vb-grid">${cases.map((c, i) => card(c, i < 3)).join('')}</div>
    </section>
    <section class="vb-wrap vb-end">
      <div><span class="vb-kicker">${t('How I work', 'طريقة العمل')}</span>
        <h2>${t('From a failure to a repeatable check.', 'من تعثّر التجربة إلى اختبار يمكن تكراره.')}</h2>
        <p>${t('Each walkthrough pairs a visible problem with the implementation and a way to test it. The accessibility examples identify the manual checks that still need a screen reader or a magnifier.', 'يربط كل شرح بين المشكلة الظاهرة وطريقة تنفيذ الحل واختباره. توضّح أمثلة إمكانية الوصول ما تبقّى من اختبارات يدوية باستخدام قارئ الشاشة أو أداة التكبير.')}</p>
      </div><div class="vb-actions"><a class="vb-button vb-blue" href="${contact()}">${label(t('Contact Ethan', 'تواصل مع إيثان'))}</a>
      <a class="vb-text" href="${github}?tab=repositories">${label(t('All repositories', 'كل المستودعات'))}</a></div>
    </section>`
  }
  function viewer(c) {
    const first = c.frames[0]
    const image = (f, lazy = true) =>
      `<img src="${media(c, f)}" alt="${v(f.caption)}" width="${f.width}" height="${f.height}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>`
    const labelOpen = t('Enlarge', 'تكبير'),
      labelClose = t('Close', 'إغلاق')
    const frame = (
      f,
      i,
    ) => `<a class="vb-thumb" id="frame-${f.id}" data-frame="${f.id}" data-text="${v(f.caption)}" href="${media(c, f)}" ${i === 0 ? 'aria-current="step"' : ''}>
      <span class="vb-thumb-img"><img src="${media(c, f)}" alt="" width="${f.width}" height="${f.height}" loading="lazy"></span>
      <span><small>${iso(id(i + 1))}</small> <strong>${v(f.label)}</strong></span>
    </a>`
    const cmp = c.frames.filter((f) => ['before', 'after'].includes(f.id))
    return `<section class="vb-wrap vb-viewer" id="viewer" data-viewer>
      ${heading(t('01 &nbsp; / &nbsp; Walkthrough', '٠١ &nbsp; / &nbsp; جولة مصوّرة'), t('Follow the interaction.', 'تتبّع خطوات التفاعل.'))}
      <div class="vb-gallery">
        <div class="vb-toolbar">
          <span class="vb-position" dir="ltr"><b data-pos>01</b> <span>/ ${id(c.frames.length)}</span></span>
          <div class="vb-controls vb-js">
            <button id="compare" type="button" data-compare aria-pressed="false">${icon('compare')} ${t('Compare', 'قارن')}</button>
            <button type="button" data-back aria-label="${t('Previous screen', 'اللقطة السابقة')}">${icon('prev')}</button>
            <button type="button" data-forward aria-label="${t('Next screen', 'اللقطة التالية')}">${icon('next')}</button>
          </div>
          <a class="vb-full" href="${media(c, first)}" data-open>${icon('open')} ${labelOpen}</a>
        </div>
        <figure class="vb-solo" data-solo>
          <a class="vb-frame-image" href="${media(c, first)}" data-open>${image(first, false)}<span class="vb-more-image" hidden>${label(t('Open full height', 'اعرض اللقطة كاملة'), 'open')}</span></a>
          <figcaption aria-live="polite" aria-atomic="true"><strong>${v(first.label)}</strong><span>${v(first.caption)}</span></figcaption>
        </figure>
        <div class="vb-pair" data-pair hidden>${cmp
          .map(
            (f) => `<figure>
          <a class="vb-frame-image" href="${media(c, f)}" data-zoom="${f.id}">${image(f)}</a>
          <figcaption><strong>${v(f.label)}</strong><span>${v(f.caption)}</span></figcaption>
        </figure>`,
          )
          .join('')}</div>
        <nav class="vb-rail" aria-label="${t('All annotated screenshots', 'جميع اللقطات المشروحة')}">${c.frames.map(frame).join('')}</nav>
      </div>
      <details class="vb-transcript"><summary>${t('All screenshots and captions', 'جميع اللقطات وشروحها')} <span dir="ltr">(${c.frames.length})</span></summary><ol>${c.frames.map((f) => `<li><a href="${media(c, f)}">${v(f.label)} ${icon('out')}</a><p>${v(f.caption)}</p></li>`).join('')}</ol></details>
      <dialog class="vb-modal" aria-labelledby="vb-modal-heading">
        <div class="vb-modal-top">
          <strong id="vb-modal-heading">${v(first.label)}</strong>
          <button type="button" data-actual aria-pressed="false" aria-label="100% · ${t('Actual size', 'الحجم الأصلي')}">${icon('zoom')} <bdi dir="ltr">100%</bdi></button>
          <a data-raw href="${media(c, first)}" aria-label="${t('Open original image', 'افتح الصورة الأصلية')}">${icon('out')}</a>
          <button type="button" data-close autofocus aria-label="${labelClose}">${icon('close')}</button>
        </div>
        <div class="vb-canvas" tabindex="0" role="region" aria-label="${t('Screenshot', 'لقطة الشاشة')}" dir="ltr"><img src="${media(c, first)}" alt="${v(first.caption)}"></div>
        <div class="vb-modal-bottom"><button type="button" data-back aria-label="${t('Previous screen', 'اللقطة السابقة')}">${icon('prev')}</button>
          <p role="status"></p><button type="button" data-forward aria-label="${t('Next screen', 'اللقطة التالية')}">${icon('next')}</button></div>
      </dialog>
    </section>`
  }
  function notes(c) {
    const proof = c.repo + '/blob/main/'
    const extra =
      c.track === 'repair'
        ? `<a href="${proof}service.test.mjs">${label(t('SQLite service test', 'اختبار خدمة SQLite'))}</a>`
        : c.id === 12
          ? `<a href="${proof}evidence/zoom.json">${label(t('Zoom measurements', 'قياسات التكبير'))}</a>`
          : ''
    const primary =
      c.track === 'accessibility'
        ? t('Join the waitlist', 'انضم لقائمة الانتظار')
        : t('Discuss a similar issue', 'ناقش مشكلة مماثلة')
    return `<section class="vb-wrap vb-notes">
      ${heading(t('02 &nbsp; / &nbsp; Implementation', '٠٢ &nbsp; / &nbsp; التنفيذ'), t('Inside the fix.', 'تفاصيل الإصلاح.'))}
      <div class="vb-note-layout">
        <div class="vb-explain">
          <h3>${t('The decision', 'القرار الهندسي')}</h3><p>${v(c.decision)}</p>
          <h3>${t('Why it works', 'كيف يعمل الحل')}</h3><p>${v(c.reason)}</p>
        </div>
        <div class="vb-source">
          <div>${icon('code')} ${iso(c.source)} <small dir="ltr">${safe(c.lines.slice(1))}</small></div>
          <pre tabindex="0" aria-label="${t('Source excerpt', 'مقتطف من الكود')}" dir="ltr"><code>${safe(c.code)}</code></pre>
          <a href="${proof}${safe(c.source)}${c.lines}">${label(t('Open these lines on GitHub', 'افتح هذه الأسطر على GitHub'))}</a>
        </div>
      </div>
    </section>
    <section class="vb-wrap vb-notes" id="verification">
      ${heading(t('03 &nbsp; / &nbsp; Verification', '٠٣ &nbsp; / &nbsp; التحقّق'), t('Check it yourself.', 'اختبر النتيجة بنفسك.'))}
      <div class="vb-note-layout">
        <div class="vb-explain"><h3>${t('Try this sequence', 'جرّب هذه الخطوات')}</h3><p>${v(c.check)}</p>
          <h3>${t('What this example covers', 'حدود هذا المثال')}</h3><p>${v(c.scope)}</p>
        </div>
        <aside class="vb-proof">
          <div>${icon('tick')} ${iso(c.checks)} ${t('recorded browser checks', 'فحصًا مسجّلًا في المتصفح')}</div>
          <a href="${c.repo}#verification">${label(t('Install and run locally', 'التشغيل محليًا'))}</a>
          <a href="${proof}test.mjs">${label(t('Playwright test', 'اختبار Playwright'))}</a>
          <a href="${proof}evidence/checks.json">${label(t('Recorded results', 'نتائج الاختبارات'))}</a>${extra}
          ${c.baseline ? `<a href="${safe(c.baseline)}">${label(t('Reproduce the original fault', 'أعد إنتاج المشكلة'))}</a>` : ''}
        </aside>
      </div>
    </section>
    <section class="vb-wrap vb-next">
      <a class="vb-button vb-blue" href="${contact(c)}">${label(site ? primary : t('Contact Ethan', 'تواصل مع إيثان'))}</a>
      <a class="vb-text" href="${url()}#cases">${icon('grid')} ${t('All projects', 'كل المشاريع')}</a>
      ${((other) => `<a class="vb-text" href="${url(other.slug)}">${t('Next', 'التالي')} &nbsp; ${iso(other.product)} ${icon('next')}</a>`)(cases[c.id % cases.length])}
    </section>`
  }
  function project(c) {
    return `<section class="vb-dark vb-case" style="--vb-accent:${c.accent}">
      <div class="vb-wrap">
        <nav class="vb-crumb" aria-label="${t('Breadcrumb', 'مسار التنقل')}">
          <a href="${url()}#cases">${icon('grid')} ${t('Projects', 'المشاريع')}</a><span>/</span>
          <a href="${url()}?track=${c.track}#cases">${v(tracks[c.track])}</a>
          <span>/</span>${iso(id(c.id))}
        </nav>
        <div class="vb-hero-layout">
          <div class="vb-hero-copy">
            <span class="vb-kicker"><i></i>${iso(c.product)}</span>
            <h1>${v(c.title)}</h1><p>${v(c.ask)}</p>
            ${openLinks(c)}
          </div>
          <div class="vb-case-art">
            <a href="#viewer" aria-label="${t('See annotated screenshots', 'شاهد اللقطات المشروحة')}">
              <img src="${art(c.slug + '.svg')}" width="1280" height="578" alt="" fetchpriority="high">
            </a>
            <span>${v(c.metric)}</span>
          </div>
        </div>
        <div class="vb-under">
          ${iso(c.stack)}
          <a href="#viewer">${c.frames.length} ${t('screens', 'لقطات')} ${icon('down')}</a>
          <a href="#verification">${t('Verification', 'التحقّق')} ${icon('down')}</a>
        </div>
      </div>
    </section>
    ${viewer(c)}${notes(c)}`
  }
  if (section === 'featured' || section === 'accessibility') {
    const a11y = section === 'accessibility'
    return `<section class="vb-book vb-embedded" dir="${ar ? 'rtl' : 'ltr'}">
      <div class="vb-wrap">${heading(t('Public engineering work', 'مشاريع هندسية مفتوحة'), a11y ? t('Four accessibility demos.', 'أربعة عروض لإمكانية الوصول.') : t('Try the work.', 'جرّب المشاريع.'), a11y ? t('Explore four working examples with keyboard tests, annotated screenshots and source code. Manual assistive technology review is pending.', 'جرّب أربعة أمثلة مع اختبارات لوحة المفاتيح ولقطات مشروحة والكود المصدري. ما زالت اختبارات التقنيات المساعدة اليدوية مطلوبة.') : t('Choose a project from each discipline. See what failed, run the demo and inspect the exact code that changed the outcome.', 'استكشف مثالًا من كل مجال. تعرّف إلى المشكلة وجرّب العرض وراجع الأسطر التي غيّرت النتيجة.'))}
      <div class="vb-grid ${a11y ? 'vb-grid-four' : ''}">${(a11y ? cases.filter((c) => c.track === 'accessibility') : featured).map((c) => card(c)).join('')}</div>
      <div class="vb-actions"><a href="${url()}#cases" class="vb-button vb-blue">${label(t('See all 12 projects', 'كل المشاريع الـ 12'), 'next')}</a><a class="vb-text" href="${github}">${label(t('Ethan on GitHub', 'إيثان على GitHub'))}</a></div></div></section>`
  }
  return `<div class="vb-book" data-book dir="${ar ? 'rtl' : 'ltr'}">${single ? project(single) : index()}</div>`
}
