/* Tiny soft-navigation router.
   Persistent: #site-header, #mnav, .skip (+ router UI). Swapped on every navigation: every other
   child of <body> (the page), the page <style> blocks and the page scripts.
   Page scripts (<script type="text/plain" data-ps>) run through a tracker, so destroy() can undo
   every window/document listener, timer, rAF loop and observer the page created. */
import { pages } from './pages/registry.js'
import { pickTransition, runTransition, isBusy } from './transitions.js'

const PERSIST = '#site-header,#mnav,.skip,#route-announcer,#route-progress,.tx-layer'
const SKIP_TAGS = ['SCRIPT', 'STYLE', 'LINK', 'NOSCRIPT']
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const key = (p) => p.replace(/\/index\.html$|\.html$/, '').replace(/\/+$/, '') || '/'
const pageNodes = (root = document.body) => [...root.children].filter((el) => !el.matches(PERSIST) && !SKIP_TAGS.includes(el.tagName))

/* ---------- tracker: remembers everything the current page registers ---------- */
let T = fresh()
function fresh() { return { ev: [], timers: new Set(), ints: new Set(), raf: new Set(), obs: [] } }
const O = {
  add: EventTarget.prototype.addEventListener, st: window.setTimeout.bind(window), si: window.setInterval.bind(window),
  raf: window.requestAnimationFrame.bind(window), ct: window.clearTimeout.bind(window), ci: window.clearInterval.bind(window), caf: window.cancelAnimationFrame.bind(window),
}
const isGlobal = (t) => t === window || t === document || t === document.documentElement || t === document.body
EventTarget.prototype.addEventListener = function (type, fn, opts) {
  const self = this ?? window // bare addEventListener(...) calls arrive with this === undefined
  if (isGlobal(self) && fn) {
    // pages used to rely on DOMContentLoaded/load; they never fire again after a soft navigation
    if ((type === 'DOMContentLoaded' && document.readyState !== 'loading') || (type === 'load' && document.readyState === 'complete')) {
      queueMicrotask(() => (fn.handleEvent ? fn.handleEvent(new Event(type)) : fn.call(self, new Event(type)))); return
    }
    T.ev.push([self, type, fn, opts])
  }
  return O.add.call(self, type, fn, opts)
}
window.setTimeout = (fn, ms, ...a) => { const t = T; const id = O.st(function () { t.timers.delete(id); if (typeof fn === 'function') fn.apply(this, a) }, ms); t.timers.add(id); return id }
window.setInterval = (fn, ms, ...a) => { const id = O.si(fn, ms, ...a); T.ints.add(id); return id }
window.requestAnimationFrame = (fn) => { const t = T; const id = O.raf((ts) => { t.raf.delete(id); fn(ts) }); t.raf.add(id); return id }
for (const n of ['IntersectionObserver', 'ResizeObserver', 'MutationObserver']) {
  const Orig = window[n]; if (!Orig) continue
  window[n] = class extends Orig { constructor(...a) { super(...a); T.obs.push(this) } }
}
function untrack() {
  for (const [t, type, fn, opts] of T.ev) t.removeEventListener(type, fn, opts)
  T.timers.forEach((i) => O.ct(i)); T.ints.forEach((i) => O.ci(i)); T.raf.forEach((i) => O.caf(i))
  T.obs.forEach((o) => { try { o.disconnect() } catch {} })
  T = fresh()
}

/* ---------- current page ---------- */
let destroyFn = null
async function loadPage(name) { return pages[name] ? pages[name]() : null }
function initPage(name, mod, scriptTexts) {
  document.querySelector('main:not([id])')?.setAttribute('id', 'main')
  if (mod) { destroyFn = mod.init(document.getElementById('root')); return }
  try { new Function(scriptTexts.join('\n;\n'))() } catch (e) { console.error('[page script]', e) }
}
function destroyPage() {
  try { if (typeof destroyFn === 'function') destroyFn() } catch (e) { console.error(e) }
  destroyFn = null; untrack()
  document.getElementById('mnav')?.classList.remove('open')
}

/* ---------- page <style> diff (keep identical blocks, so nothing re-parses / flickers) ---------- */
const pageStyles = () => [...document.querySelectorAll('style:not([data-pg]):not([data-vite-dev-id])')]
function syncStyles(doc) {
  const next = [...doc.querySelectorAll('style')]
  const nextTexts = new Set(next.map((s) => s.textContent))
  const have = new Set()
  for (const s of pageStyles()) { if (nextTexts.has(s.textContent) && !have.has(s.textContent)) have.add(s.textContent); else s.remove() }
  for (const s of next) if (!have.has(s.textContent)) { have.add(s.textContent); document.head.appendChild(document.importNode(s, true)) }
}

/* ---------- fetching ---------- */
const cache = new Map()
function fetchHTML(url, signal) {
  const k = url.split('#')[0]
  if (!cache.has(k)) {
    const p = fetch(k, { credentials: 'same-origin' }).then((r) => { if (!r.ok) throw new Error(r.status); return r.text() })
    p.catch(() => cache.delete(k)); cache.set(k, p)
  }
  return signal ? Promise.race([cache.get(k), new Promise((_, rej) => signal.addEventListener('abort', () => rej(new DOMException('abort', 'AbortError'))))]) : cache.get(k)
}

/* ---------- UI helpers ---------- */
let bar, announcer
function ui() {
  const st = document.createElement('style'); st.dataset.pg = 'router'
  st.textContent = '#route-progress{position:fixed;left:0;top:0;height:2px;width:0;background:#39ff6a;box-shadow:0 0 10px #39ff6a;z-index:9999;pointer-events:none;opacity:1}#route-announcer{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}[tabindex="-1"]:focus{outline:none}'
  document.head.appendChild(st)
  bar = document.createElement('div'); bar.id = 'route-progress'
  announcer = document.createElement('div'); announcer.id = 'route-announcer'; announcer.setAttribute('aria-live', 'polite')
  document.body.append(bar, announcer)
}
const progress = {
  start() { bar.style.transition = 'none'; bar.style.opacity = '1'; bar.style.width = '0'; bar.offsetWidth; bar.style.transition = 'width 8s cubic-bezier(.1,.6,.2,1)'; bar.style.width = '80%' },
  done() { bar.style.transition = 'width .2s'; bar.style.width = '100%'; O.st(() => { bar.style.transition = 'opacity .25s'; bar.style.opacity = '0' }, 220) },
}
const anim = (els, frames, opts) => Promise.all(els.map((e) => e.animate(frames, opts).finished.catch(() => {})))

function setActive(u) {
  document.querySelectorAll('#site-header nav.main a, #mnav a').forEach((a) => {
    const l = new URL(a.href, location.href)
    const on = !l.hash && !a.hasAttribute('download') && l.origin === location.origin && key(l.pathname) === key(u.pathname)
    a.classList.toggle('on', on)
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current')
  })
}

/* ---------- navigation ---------- */
let ctl, current = location.pathname
async function go(href, { push = true, pop = false, trigger = "" } = {}) {
  if (isBusy()) return
  const u = new URL(href, location.href)
  if (!pop && u.pathname === current && u.search === location.search && !u.hash) { scrollTo({ top: 0, behavior: 'instant' }); return }
  if (pop && u.pathname === current) { if (history.state?.y != null) scrollTo({ top: history.state.y, behavior: 'instant' }); return }
  ctl?.abort(); ctl = new AbortController(); const { signal } = ctl
  const slow = O.st(progress.start, 150)
  try {
    const doc = new DOMParser().parseFromString(await fetchHTML(u.href, signal), 'text/html')
    const name = doc.body?.dataset.page
    if (!name || !pageNodes(doc.body).length) throw new Error('no page')
    const mod = await loadPage(name)
    if (signal.aborted) return
    const tx = pop ? 'none' : pickTransition(key(u.pathname), trigger, false)
    const fx = !reduce && tx === 'none'
    const apply = async () => {
    if (fx) await anim(pageNodes(), [{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'ease', fill: 'forwards' })
    if (signal.aborted) { pageNodes().forEach((e) => e.getAnimations().forEach((a) => a.cancel())); return }
    if (!pop) history.replaceState({ ...history.state, y: scrollY }, '') // popstate: the entry we stand on is already the destination
    destroyPage()
    // swap: only the page nodes, styles, title, meta — never the header
    pageNodes().forEach((n) => n.remove())
    syncStyles(doc)
    const nodes = pageNodes(doc.body).map((n) => document.adoptNode(n))
    document.getElementById('mnav').after(...nodes)
    document.title = doc.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', doc.querySelector('meta[name="description"]')?.content || '')
    document.body.className = doc.body.className; document.body.dataset.page = name
    if (push && !pop) history.pushState({}, '', u.href)
    current = u.pathname
    setActive(u)
    initPage(name, mod, [...doc.querySelectorAll('script[data-ps]')].map((s) => s.textContent))
    if (fx) anim(nodes, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })
    // scroll (re-applied twice while the new page finishes laying out, unless the user already moved)
    const place = () => {
      const target = u.hash && document.getElementById(decodeURIComponent(u.hash.slice(1)))
      if (pop && history.state?.y != null) scrollTo({ top: history.state.y, behavior: 'instant' })
      else if (target) target.scrollIntoView({ behavior: 'instant' })
      else scrollTo({ top: 0, behavior: 'instant' })
      return scrollY
    }
    let at = place()
    for (const ms of [150, 450]) O.st(() => { if (Math.abs(scrollY - at) < 2) at = place() }, ms)
    // a11y
    const h1 = document.querySelector('h1')
    if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }) }
    announcer.textContent = document.title
    }
    if (tx === "none") await apply(); else await runTransition(tx, { swap: apply, path: key(u.pathname) })
    if (signal.aborted) return
    O.ct(slow); progress.done()
  } catch (e) {
    if (e?.name === 'AbortError') return
    console.warn('[router] falling back to full load', e)
    location.href = u.href
  }
}

/* ---------- start ---------- */
export function start() {
  history.scrollRestoration = 'manual'
  ui()
  const name = document.body.dataset.page
  const first = () => initPage(name, null, [...document.querySelectorAll('script[data-ps]')].map((s) => s.textContent))
  history.replaceState({ ...history.state, y: scrollY }, '')
  setActive(new URL(location.href))
  const boot = pages[name] ? pages[name]().then((m) => initPage(name, m)) : Promise.resolve(first())
  boot.catch((e) => console.error(e))

  const internal = (a) => {
    if (!a || !a.href) return null
    const u = new URL(a.href, location.href)
    if (a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-no-router')) return null
    if (u.origin !== location.origin || !/^https?:$/.test(u.protocol)) return null
    if (/\.[a-z0-9]+$/i.test(u.pathname) && !/\.html?$/i.test(u.pathname)) return null
    if (u.pathname === location.pathname && u.search === location.search && u.hash) return null
    return u
  }
  O.add.call(document, 'click', (e) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return
    const u = internal(e.target.closest?.('a[href]')); if (!u) return
    e.preventDefault(); go(u.href, { trigger: e.target.closest('a[href]').dataset.tx || '' })
  })
  const warm = (e) => { const u = internal(e.target.closest?.('a[href]')); if (u && u.pathname !== location.pathname) fetchHTML(u.href).catch(() => {}) }
  for (const t of ['pointerenter', 'focusin', 'touchstart']) O.add.call(document, t, warm, { capture: true, passive: true })
  let sv; O.add.call(window, 'scroll', () => { O.ct(sv); sv = O.st(() => history.replaceState({ ...history.state, y: scrollY }, ''), 120) }, { passive: true })
  O.add.call(window, 'popstate', () => go(location.href, { push: false, pop: true }))
}
