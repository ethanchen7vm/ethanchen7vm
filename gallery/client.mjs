// Server-rendered links work with JavaScript disabled. Enhancement is local to this page.
function initBook(book) {
  const q = (s) => book.querySelector(s)
  const all = (s) => [...book.querySelectorAll(s)]
  const rtl = book.dir === 'rtl'
  const listeners = (s, fn) => all(s).forEach((el) => el.addEventListener('click', fn))
  const pressed = (el, v) => el.setAttribute('aria-pressed', String(v))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const stages = all('[data-feature]')
  const filters = all('[data-filter]')
  const cards = all('[data-track]')
  if (stages.length) {
    const tabs = all('[data-feature-select]')
    tabs.forEach((button, i) => {
      button.addEventListener('click', () => {
        stages.forEach((panel, k) => {
          panel.hidden = k !== i
        })
        tabs.forEach((b, k) => pressed(b, k === i))
      })
    })
    const screen = q('.vb-screen-stack')
    const reset = () => {
      screen.style.removeProperty('transform')
    }
    screen.addEventListener('pointermove', (e) => {
      if (reduced.matches || e.pointerType !== 'mouse') return
      const { left, top, width, height } = screen.getBoundingClientRect()
      const tx = (e.clientX - left) / width - 0.5
      const ty = (e.clientY - top) / height - 0.5
      screen.style.transform = `perspective(1200px) rotateY(${tx * 5}deg) rotateX(${-ty * 5}deg)`
    })
    screen.addEventListener('pointerleave', reset)
    reduced.addEventListener('change', reset)
  }
  if (filters.length) {
    const choice = (track, save) => {
      if (!filters.some((b) => b.dataset.filter === track)) track = 'all'
      filters.forEach((b) => pressed(b, b.dataset.filter === track))
      cards.forEach((el) => {
        el.hidden = track !== 'all' && el.dataset.track !== track
      })
      q('[data-result]').textContent = cards.filter((c) => !c.hidden).length + ' / ' + cards.length
      if (save) {
        const url = new URL(location.href)
        if (track === 'all') url.searchParams.delete('track')
        else url.searchParams.set('track', track)
        url.hash = 'cases'
        history.replaceState(null, '', url)
      }
      document.querySelectorAll('[data-other-lang]').forEach((link) => {
        const alt = new URL(link.href)
        if (track === 'all') alt.searchParams.delete('track')
        else alt.searchParams.set('track', track)
        alt.hash = track === 'all' ? '' : 'cases'
        link.href = alt
      })
    }
    filters.forEach((b) => b.addEventListener('click', () => choice(b.dataset.filter, true)))
    choice(new URL(location.href).searchParams.get('track'), false)
  }
  const viewer = q('[data-viewer]')
  if (viewer) {
    const frames = all('[data-frame]')
    const solo = q('[data-solo]')
    const image = q('[data-solo] img')
    const pair = q('[data-pair]')
    const open = q('.vb-full')
    const modal = q('dialog')
    const compare = q('[data-compare]')
    const canvas = q('.vb-canvas')
    const zoom = q('[data-actual]')
    const rail = q('.vb-rail')
    const modalImage = q('.vb-canvas img')
    let current = 0,
      large = 0,
      opener = null
    const keyIndex = (value) => frames.findIndex((a) => a.dataset.frame === value)
    function caption(f) {
      return f.querySelector('strong').textContent
    }
    function replaceHash(hash) {
      const url = new URL(location.href)
      url.hash = hash
      history.replaceState(null, '', url)
      document.querySelectorAll('[data-other-lang]').forEach((link) => {
        link.hash = hash
      })
    }
    function setCompare(on, record = true) {
      pressed(compare, on)
      solo.hidden = on
      pair.hidden = !on
      open.hidden = on
      q('.vb-position').hidden = on
      rail.hidden = on
      all('.vb-toolbar [data-back],.vb-toolbar [data-forward]').forEach((b) => {
        b.hidden = on
      })
      if (record) replaceHash(on ? 'compare' : 'frame-' + frames[current].dataset.frame)
    }
    function select(n, record = true) {
      current = (n + frames.length) % frames.length
      const f = frames[current]
      const thumb = f.querySelector('img')
      frames.forEach((el) => el.removeAttribute('aria-current'))
      f.setAttribute('aria-current', 'step')
      image.alt = f.dataset.text
      image.src = f.href
      image.width = Number(thumb.getAttribute('width'))
      image.height = Number(thumb.getAttribute('height'))
      const tall = Number(thumb.getAttribute('height')) / Number(thumb.getAttribute('width')) > 3
      image.classList.toggle('vb-tall', tall)
      q('.vb-more-image').hidden = !tall
      q('.vb-solo strong').textContent = caption(f)
      q('.vb-solo figcaption span').textContent = f.dataset.text
      q('[data-pos]').textContent = String(current + 1).padStart(2, '0')
      all('[data-open]').forEach((a) => {
        a.href = f.href
      })
      const left = f.getBoundingClientRect(),
        view = rail.getBoundingClientRect()
      if (left.left < view.left || left.right > view.right)
        rail.scrollBy({
          left: left.left - view.left - (view.width - left.width) / 2,
          behavior: reduced.matches ? 'instant' : 'smooth',
        })
      if (record) replaceHash('frame-' + f.dataset.frame)
    }
    function focusFrame(n) {
      select(n)
      frames[current].focus({ preventScroll: true })
    }
    function actual(on) {
      canvas.classList.toggle('vb-actual', on)
      pressed(zoom, on)
      canvas.scrollTop = 0
      canvas.scrollLeft = 0
    }
    function show(n) {
      large = (n + frames.length) % frames.length
      const f = frames[large]
      modalImage.src = f.href
      modalImage.alt = f.dataset.text
      q('#vb-modal-heading').textContent = caption(f)
      q('.vb-modal-bottom p').textContent = f.dataset.text
      const raw = q('[data-raw]')
      raw.href = f.href
      const preview = f.querySelector('img')
      const long =
        Number(preview.getAttribute('height')) / Number(preview.getAttribute('width')) > 3
      actual(long)
      if (!modal.open) {
        opener = document.activeElement
        modal.showModal()
        document.documentElement.classList.add('vb-modal-on')
      }
      if (pair.hidden && large !== current) select(large)
    }
    const move = (amount) => (modal.open ? show(large + amount) : select(current + amount))
    frames.forEach((a, i) =>
      a.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        select(i)
      }),
    )
    listeners('[data-back]', () => move(-1))
    listeners('[data-forward]', () => move(1))
    compare.addEventListener('click', () => setCompare(pair.hidden))
    listeners('[data-zoom],[data-open]', (e) => {
      if (typeof modal.showModal !== 'function' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return
      e.preventDefault()
      const a = e.currentTarget
      a.focus({ preventScroll: true })
      show(a.dataset.zoom ? keyIndex(a.dataset.zoom) : current)
    })
    listeners('[data-close]', () => modal.close())
    modal.addEventListener('close', () => {
      document.documentElement.classList.remove('vb-modal-on')
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    })
    modal.addEventListener('click', (e) => {
      const rect = modal.getBoundingClientRect()
      if (
        e.target === modal &&
        (e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom)
      )
        modal.close()
    })
    zoom.addEventListener('click', () => actual(!canvas.classList.contains('vb-actual')))
    viewer.addEventListener('keydown', (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return
      if (!modal.open && !pair.hidden) return
      if (e.target === canvas && canvas.classList.contains('vb-actual')) return
      if (e.key === 'Home' && rail.contains(e.target)) {
        e.preventDefault()
        focusFrame(0)
        return
      }
      if (e.key === 'End' && rail.contains(e.target)) {
        e.preventDefault()
        focusFrame(frames.length - 1)
        return
      }
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
      e.preventDefault()
      const delta = (e.key === 'ArrowRight') !== rtl ? 1 : -1
      if (rail.contains(e.target)) focusFrame(current + delta)
      else move(delta)
    })
    const restore = () => {
      const hash = location.hash.slice(1)
      const n = keyIndex(hash.replace(/^frame-/, ''))
      if (n < 0 && hash !== 'compare') return
      if (n >= 0) select(n, false)
      setCompare(hash === 'compare', false)
      document.querySelectorAll('[data-other-lang]').forEach((link) => {
        link.hash = hash
      })
      requestAnimationFrame(() => viewer.scrollIntoView({ block: 'start', behavior: 'instant' }))
    }
    window.addEventListener('hashchange', restore)
    restore()
  }
  book.classList.add('vb-ready')
}
document.querySelectorAll('[data-book]').forEach(initBook)
