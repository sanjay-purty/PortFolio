import { useEffect, useRef } from 'react'
import { skillTree } from '../../config/portfolio.js'
import { Icon } from './icons.jsx'

const { branches, skills } = skillTree
const plural = (n) => `${n} project${n > 1 ? 's' : ''}`
const branchOf = (id) => branches.find((b) => b.skills.includes(id))

export default function AboutDrawer({ open, skill, onClose, onSelect }) {
  const panel = useRef(null)
  const lastFocus = useRef(null)
  const k = skills[skill]
  const b = skill && branchOf(skill)

  // focus management: move in on open, return on close
  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement
      panel.current?.querySelector('.cl')?.focus()
    } else if (lastFocus.current) {
      lastFocus.current.focus?.()
      lastFocus.current = null
    }
  }, [open])

  const onKeyDown = (e) => {
    if (e.key !== 'Tab') return
    const f = [...panel.current.querySelectorAll('button')]
    if (!f.length) return
    const first = f[0], last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }

  const step = (n) => {
    const i = b.skills.indexOf(skill)
    onSelect(b.id, b.skills[(i + n + b.skills.length) % b.skills.length])
  }

  return (
    <div id="ab" className={open ? 'on' : ''}>
      <div className="bd" onClick={onClose} />
      <aside
        className="pn" ref={panel} role="dialog" aria-modal="true" aria-label={k ? `About ${k.name}` : 'About this technology'}
        aria-hidden={!open} inert={!open} onKeyDown={onKeyDown} style={b ? { '--bc': b.color } : undefined}
      >
        {k && (
          <>
            <div className="hd">
              <div className="top">
                <span className="pill">{b.name}</span>
                <button className="cl" aria-label="Close" onClick={onClose}>✕</button>
              </div>
              <div className="idn">
                <div className="big"><Icon id={skill} /></div>
                <div><h2>{k.name}</h2><p>{k.tagline} · Used in {plural(k.count)}</p></div>
              </div>
            </div>
            <div className="bd2 re" key={skill}>
              <div className="sec"><h4>ABOUT</h4><p>{k.about}</p></div>
              <div className="sec"><h4>TYPICALLY USED FOR</h4><p>{k.usedFor}</p></div>
              <div className="sec"><h4>KEY CONCEPTS</h4><div className="tg">{k.concepts.map((c) => <span key={c}>{c}</span>)}</div></div>
              <div className="sec">
                <h4>IN MY PROJECTS</h4>
                {k.projects.length ? (
                  <ul className="plist">
                    {k.projects.map((p) => (
                      <li key={p.name}>
                        <b>{p.link ? <a href={p.link} target="_blank" rel="noreferrer">{p.name}</a> : p.name}</b>
                        {p.description && <span>{p.description}</span>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="todo"><b>[ ADD ]</b>{plural(k.count)}: name each one, what you built with {k.name}, and a link.</div>
                )}
              </div>
              <div className="sec">
                <h4>GOES WITH</h4>
                <div className="tg">
                  {k.goesWith.map((r) => (
                    <button key={r} className="rel" onClick={() => onSelect(branchOf(r).id, r)}>
                      <Icon id={r} />{skills[r].name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="ft">
              <button onClick={() => step(-1)}>← Prev</button>
              <i>{b.skills.indexOf(skill) + 1} / {b.skills.length} · {b.name.toUpperCase()}</i>
              <button onClick={() => step(1)}>Next →</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
