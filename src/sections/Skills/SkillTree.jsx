import { useEffect, useMemo, useRef, useState } from 'react'
import { skillTree } from '../../config/portfolio.js'
import { Icon } from './icons.jsx'

const { branches, skills, copy } = skillTree
const plural = (n) => `${n} project${n > 1 ? 's' : ''}`
const leafPath = (b, [lx, ly]) => {
  const mx = (b.x + lx) / 2
  return `M${b.x} ${b.y} C${mx} ${b.y} ${mx} ${ly} ${lx} ${ly}`
}

export default function SkillTree({ branch, pick, onSelect, onReset }) {
  const [hovBranch, setHovBranch] = useState(null)
  const [hovSkill, setHovSkill] = useState(null)
  const [hintOff, setHintOff] = useState(false)
  const [pulses, setPulses] = useState([])
  const [visible, setVisible] = useState(true)
  const twRef = useRef(null)
  const treeRef = useRef(null)
  const scrollRef = useRef(null)
  const pulseId = useRef(0)

  // running order over labels + cards for stagger delays
  const order = useMemo(() => {
    const o = {}
    let i = 0
    branches.forEach((b) => {
      o[b.id] = i++
      b.skills.forEach((s) => { o[s] = i++ })
    })
    return o
  }, [])

  useEffect(() => {
    if (branch) setHintOff(true)
  }, [branch])

  // bright pulse on selecting a (new) branch
  useEffect(() => {
    if (!branch) return
    const b = branches.find((x) => x.id === branch)
    const list = [{ key: ++pulseId.current, d: b.path, kind: 'trunk', delay: 0 }]
    b.skills.forEach((s, j) => {
      list.push({ key: ++pulseId.current, d: leafPath(b, skills[s].pos), kind: 'leaf', delay: 800 + j * 90 })
    })
    setPulses(list)
  }, [branch])

  // pause loops when off-screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(twRef.current)
    return () => io.disconnect()
  }, [])

  // start horizontally centred on small screens
  useEffect(() => {
    const el = scrollRef.current
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
  }, [])

  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const onMove = (e) => {
    if (reduce) return
    const r = twRef.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    treeRef.current.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`)
    treeRef.current.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`)
  }
  const onLeave = () => {
    treeRef.current.style.setProperty('--ry', '0deg')
    treeRef.current.style.setProperty('--rx', '0deg')
  }

  const cur = branches.find((b) => b.id === branch)
  const zoomStyle = cur
    ? { transformOrigin: `${cur.x / 10}% ${cur.y / 5.7}%`, transform: 'scale(1.08)' }
    : { transform: 'scale(1)' }
  const pos = (x, y) => ({ left: `${x / 10}%`, top: `${y / 5.7}%` })

  return (
    <div id="scroller" ref={scrollRef}>
      <div id="tw" ref={twRef} className={visible ? '' : 'paused'} onClick={() => branch && onReset()} onMouseMove={onMove} onMouseLeave={onLeave}>
        <div id="zoom" style={zoomStyle}>
          <div id="tree" ref={treeRef} className={branch ? 'has' : ''}>
            <svg id="lines" viewBox="0 0 1000 570" preserveAspectRatio="none" aria-hidden="true">
              {branches.map((b, i) => {
                const sel = branch === b.id
                return (
                  <g key={b.id} className={`branch${sel ? ' sel' : ''}`}>
                    <g className="trunkall">
                      {['s-out', 's-mid', 's-in'].map((c, k) => (
                        <path key={c} d={b.path} pathLength="100" className={`strand ${c}`} style={{ animationDelay: `${150 + (k % 3) * 60}ms` }} />
                      ))}
                    </g>
                    <g className="late">
                      <path d={b.path} pathLength="100" className="flow" style={{ animationDelay: `${-i * 0.7}s` }} />
                      {b.skills.map((s, j) => {
                        const d = leafPath(b, skills[s].pos)
                        const hot = hovSkill === s
                        return (
                          <g key={s}>
                            <path d={d} className={`leafln${hot ? ' hot' : ''}`} />
                            <path d={d} pathLength="100" className="leafflow" style={{ animationDelay: `${-j * 1.1}s` }} />
                          </g>
                        )
                      })}
                    </g>
                  </g>
                )
              })}
              {pulses.map((p) => (
                <path
                  key={p.key} d={p.d} pathLength="100" className={`pulse ${p.kind}`}
                  style={{ animationDelay: `${p.delay}ms` }}
                  onAnimationEnd={() => setPulses((l) => l.filter((x) => x.key !== p.key))}
                />
              ))}
            </svg>

            {branches.map((b) => (
              <div key={b.id}>
                <div
                  className={`node branch in${branch === b.id ? ' sel' : ''}`}
                  style={{ ...pos(b.x, b.y), '--z': '22px', animationDelay: `${0.5 + order[b.id] * 0.12}s` }}
                >
                  <button
                    className="cat fl" style={{ '--col': b.color, animationDelay: `${-order[b.id]}s` }}
                    onMouseEnter={() => setHovBranch(b.id)} onMouseLeave={() => setHovBranch(null)}
                    onClick={(e) => { e.stopPropagation(); onSelect(b.id, null, false) }}
                  >
                    {b.name}
                  </button>
                </div>
                {b.skills.map((s) => {
                  const k = skills[s]
                  const cls = `node branch leaf in${branch === b.id ? ' sel' : ''}${pick === s ? ' pick' : ''}${hovBranch === b.id && !branch ? ' hov' : ''}`
                  return (
                    <div key={s} className={cls} style={{ ...pos(...k.pos), '--z': '36px', animationDelay: `${0.9 + order[s] * 0.09}s` }}>
                      <button
                        className="lc fl" style={{ animationDelay: `${-(order[s] * 0.8)}s` }}
                        onMouseEnter={() => setHovSkill(s)} onMouseLeave={() => setHovSkill(null)}
                        onClick={(e) => { e.stopPropagation(); onSelect(b.id, s, true) }}
                        aria-label={`${k.name}, used in ${plural(k.count)}. Open About panel`}
                      >
                        <Icon id={s} />
                        <div><b>{k.name}</b><span>Used in {plural(k.count)}</span></div>
                      </button>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
        <div id="hint" className={hintOff ? 'off' : ''}>{copy.hint}</div>
      </div>
    </div>
  )
}
