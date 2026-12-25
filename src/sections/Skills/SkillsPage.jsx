import { useCallback, useEffect, useRef, useState } from 'react'
import '@fontsource/pixelify-sans/500.css'
import '@fontsource/pixelify-sans/700.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import { skillTree } from '../../config/portfolio.js'
import SkillTree from './SkillTree.jsx'
import AboutDrawer from './AboutDrawer.jsx'
import { Icon } from './icons.jsx'

const { branches, skills, tools, workflow, focusAreas, questLog, copy } = skillTree
const plural = (n) => `${n} project${n > 1 ? 's' : ''}`

export default function SkillsPage() {
  const [branch, setBranch] = useState(null)
  const [pick, setPick] = useState(null)
  const [drawer, setDrawer] = useState(false)
  const [drawerSkill, setDrawerSkill] = useState(null)
  const state = useRef({})
  state.current = { drawer, drawerSkill }

  const select = useCallback((b, s, about) => {
    setBranch(b)
    setPick(s)
    if (s && about !== false) { setDrawerSkill(s); setDrawer(true) }
  }, [])
  const reset = useCallback(() => { setBranch(null); setPick(null) }, [])
  const close = useCallback(() => setDrawer(false), [])

  // deep link from the About page: skills.html?skill=react
  useEffect(() => {
    const id = new URLSearchParams(location.search).get('skill')
    const b = branches.find((x) => x.skills.includes(id))
    if (b) select(b.id, id, true)
  }, [select])

  useEffect(() => {
    const onKey = (e) => {
      const { drawer, drawerSkill } = state.current
      if (e.key === 'Escape') { drawer ? close() : reset() }
      else if (drawer && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const b = branches.find((x) => x.skills.includes(drawerSkill))
        const i = b.skills.indexOf(drawerSkill)
        const n = b.skills.length
        select(b.id, b.skills[(i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n], true)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [close, reset, select])

  const cur = branches.find((b) => b.id === branch)

  return (
    <>
      <main>
        <SkillTree branch={branch} pick={pick} onSelect={select} onReset={reset} />

        <div id="detail" className={cur ? 'on' : ''}>
          {cur ? (
            <>
              <h3>{cur.name}</h3>
              <div className="dchips">
                {cur.skills.map((s) => (
                  <button key={s} className={`dchip${pick === s ? ' on' : ''}`} onClick={() => select(cur.id, s, true)}>
                    <Icon id={s} />{skills[s].name} <em>· {plural(skills[s].count)}</em>
                  </button>
                ))}
              </div>
              <button className="x" onClick={reset}>Reset ✕</button>
              <div className="todo"><b>[ ADD ]</b>One line about how you use {cur.name.toLowerCase()} skills in your projects.</div>
            </>
          ) : (
            <>
              <h3>{copy.stripTitle}</h3>
              <p>{copy.stripText}</p>
            </>
          )}
        </div>

        <div className="row">
          <section className="box">
            <h2><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6z" /></svg>Tools &amp; Workflow</h2>
            <div className="tools">{tools.map((t) => <span className="tool" key={t.name}><Icon id={t.icon} />{t.name}</span>)}</div>
            <div className="wf"><b>DAILY FLOW</b>
              <div className="pipe"><div className="dot"><i /></div>
                {workflow.map(([n, ic], i) => <div className="st" style={{ '--i': i }} key={n}><span><Icon id={ic} /></span><small>{n}</small></div>)}
              </div>
            </div>
          </section>
          <section className="box">
            <h2><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></svg>Focus Areas<em>OUT OF 5</em></h2>
            <ul className="focus">
              {focusAreas.map((f, i) => (
                <li key={f.label} className={branch && f.branches.includes(branch) ? 'hl' : ''}>
                  <div className="fh"><div><b>{f.label}</b><small>{f.sub}</small></div><span>{f.meta}</span></div>
                  <div className="bar" style={{ '--w': (f.n / 5 * 100) + '%', '--d': (i * 0.15) + 's' }}><i><u /></i></div>
                </li>
              ))}
            </ul>
          </section>
          <section className="box quest">
            <h2><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V17h3v3H8v-3h3v-2.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm-1 4v1a2 2 0 0 0 1 1.7V7zm12 0h-1v2.7A2 2 0 0 0 18 8z" /></svg>Quest Log</h2>
            <ol><div className="drip"><i /></div>
              {questLog.map((q) => (
                <li key={q.title} className={q.now ? 'now' : ''}>
                  <div className="nd"><svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17l-6.1 3.5 1.4-6.8L2.2 9l6.9-.7z" /></svg></div>
                  <div className="tx"><b>{q.title}</b>{q.tag && <span className="tag">{q.tag}</span>}<small>{q.sub}</small><span className="dt">{q.date}{q.now && <span className="nw">NOW</span>}</span></div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
      <AboutDrawer open={drawer} skill={drawerSkill} onClose={close} onSelect={(b, s) => select(b, s, true)} />
    </>
  )
}
