/* transitions.js: page transitions (no dependencies). Overlays sit below the fixed #site-header. */
export const ROUTE_TX = { '/': 'loading', '/contact': 'terminal' }
export function pickTransition(path, trigger, isPop) {
  if (isPop) return 'none'
  if (path === '/contact' && trigger === 'rocket') return 'rocket'
  return ROUTE_TX[path] || 'none'
}
const st = window.setTimeout.bind(window) // captured before the router patches timers
const wait = (ms) => new Promise((r) => st(r, ms))
const A = (el, kf, o = {}) => el.animate(kf, { fill: 'both', easing: 'cubic-bezier(.7,0,.2,1)', ...o }).finished
const headerH = () => document.getElementById('site-header').getBoundingClientRect().height
let _busy = false
export const isBusy = () => _busy

function layer(z) {
  const d = document.createElement('div')
  d.className = 'tx-layer'
  d.style.cssText = `position:fixed;left:0;right:0;bottom:0;top:${headerH()}px;z-index:${z};overflow:hidden;pointer-events:none`
  document.body.appendChild(d)
  return d
}
const RK = ['.....RR.....','....RRRR....','....RRRR....','...WWWWWW...','...WWWWWW...','..WWDDDDWW..','..WDSSSSDW..','..WDSSSSDW..','..WWDDDDWW..','..WWWWWWGW..','..WWWWWWGW..','..WWRRRRGW..','..WWWWWWGW..','.RWWWWWWGWR.','RRWWWWWWGWRR','RRWWWWWWGWRR','RR.GGGGGG.RR']
const RKC = { R: '#ff5a5f', W: '#f4f7ff', D: '#1b3a8f', S: '#9be7ff', G: '#b6c3e6' }
const FL = ['..YYYYYY..','..YOOOOY..','...YOOY...','...YOOY...','....YY....','....OO....']
const FLC = { Y: '#ffe066', O: '#ff8a2b' }
function sprite(rows, px, cols) {
  const h = rows.length, w = rows[0].length; let r = ''
  rows.forEach((s, y) => [...s].forEach((ch, x) => { if (ch !== '.') r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${cols[ch]}"/>` }))
  return `<svg width="${w * px}" height="${h * px}" viewBox="0 0 ${w} ${h}" style="display:block;shape-rendering:crispEdges">${r}</svg>`
}
const TX = {
  async loading({ swap }) {
    const o = layer(950)
    o.innerHTML = `<div style="position:absolute;inset:0;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;font:clamp(11px,1.4vw,18px) 'Press Start 2P',monospace;color:#39ff6a"><div>SANJAY.DEV</div><div style="width:min(420px,70%);height:18px;border:3px solid #e8eef7;padding:2px"><i style="display:block;height:100%;width:0;background:#39ff6a"></i></div><div style="font-size:10px;color:#9fb0d8">LOADING...</div></div>`
    const L = o.firstChild, bar = L.querySelector('i')
    await A(L, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'linear' })
    await Promise.all([A(bar, [{ width: '0%' }, { width: '100%' }], { duration: 800, easing: 'steps(10)' }), swap()])
    await wait(80); await A(L, [{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'linear' }); o.remove()
  },
  async terminal({ swap, path }) {
    const o = layer(950)
    o.innerHTML = `<div style="position:absolute;inset:0;background:#02060f;padding:clamp(16px,4vw,48px);font:clamp(13px,1.6vw,20px)/2 ui-monospace,Consolas,monospace;color:#39ff6a;white-space:pre"><span></span><i style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,transparent 1px 4px)"></i></div>`
    const T = o.firstChild, t = T.firstChild
    await A(T, [{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'linear' })
    const typing = (async () => { for (const l of [`$ cd ~${path || '/contact'}`, '> loading modules... ok', '> render page_']) { for (const ch of l) { t.textContent += ch; await wait(16) } t.textContent += '\n'; await wait(90) } })()
    await Promise.all([typing, swap()])
    await wait(60); await A(T, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'linear' }); o.remove()
  },
  async rocket({ swap }) {
    const PX = innerWidth < 600 ? 8 : innerWidth < 1100 ? 11 : 14
    const o = layer(950)
    o.innerHTML = `<div style="position:absolute;inset:-20%;background:linear-gradient(135deg,#0a1130 0%,#0d1c52 60%,#39ff6a 100%);display:grid;place-items:center;border:6px solid #39ff6a"><div style="display:flex;flex-direction:column;align-items:center;rotate:45deg">${sprite(RK, PX, RKC)}${sprite(FL, PX, FLC)}</div></div>`
    const p = o.firstChild
    await A(p, [{ translate: '-110% 110%' }, { translate: '0 0' }], { duration: 620, easing: 'cubic-bezier(.4,0,.6,1)' })
    await swap(); await wait(120)
    await A(p, [{ translate: '0 0' }, { translate: '110% -110%' }], { duration: 620, easing: 'cubic-bezier(.4,0,.6,1)' }); o.remove()
  },
}
export async function runTransition(name, { swap, event, path } = {}) {
  if (_busy) return; _busy = true
  let done; const once = () => done || (done = Promise.resolve(swap()).then(() => window.scrollTo(0, 0)))
  const root = document.documentElement, ov = root.style.overflow
  try {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { await once(); return }
    root.style.overflow = 'hidden'
    if (!TX[name]) { await once(); return }
    await TX[name]({ swap: once, event, path })
  } catch (e) { console.error('transition failed', e); await once() }
  finally { document.querySelectorAll('.tx-layer').forEach((n) => n.remove()); root.style.overflow = ov; _busy = false }
}
