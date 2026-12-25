import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { experience, journey } from '../config/portfolio'
import { TechIcon } from '../lib/icons'
import { Eyebrow, Reveal, Section } from './ui'

const hues = [28, 48, 190, 150, 205, 150]

/** Pinned, scroll-driven story (modelled on the reference's Launch → Autopilot → Monetize steps). */
function Journey() {
  const ref = useRef(null)
  const [i, setI] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setI(Math.min(journey.length - 1, Math.max(0, Math.floor(v * journey.length)))))
  const goTo = (k) => {
    const r = ref.current.getBoundingClientRect()
    const top = r.top + window.scrollY + (ref.current.offsetHeight - window.innerHeight) * ((k + 0.5) / journey.length)
    window.scrollTo({ top, behavior: 'smooth' })
  }
  const s = journey[i]
  const h = hues[i % hues.length]
  return (
    <div ref={ref} style={{ height: `${journey.length * 85}svh` }} className="relative">
      <div className="sticky top-0 h-[100svh] p-2 sm:p-4">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink text-white transition-[background] duration-700"
          style={{ backgroundImage: `radial-gradient(ellipse 70% 60% at 75% 30%, hsl(${h} 70% 22% / .85), transparent 70%)` }}>
          <div className="dots absolute inset-0 opacity-50" />
          <div className="relative z-10 px-5 pt-24 sm:px-10 sm:pt-28">
            <Eyebrow dark>Development journey</Eyebrow>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 my-auto px-5 sm:px-10" aria-live="polite">
              <span className="glass inline-block rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-zinc-200">Step {String(i + 1).padStart(2, '0')}{s.current ? ' · now' : ''}</span>
              <h3 className="display mt-6 max-w-5xl text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.98]">{s.title}</h3>
              <p className="mt-6 max-w-xl text-lg text-zinc-300">{s.text}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {s.tech.map((t) => <span key={t} className="glass flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm"><TechIcon name={t} size={18} />{t}</span>)}
              </div>
            </motion.div>
          </AnimatePresence>

          <span aria-hidden="true" className="display pointer-events-none absolute -right-4 top-1/4 text-[28vw] leading-none text-white/[0.04]">{i + 1}</span>

          <ol className="absolute right-12 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 lg:flex" aria-label="Journey steps">
            {journey.map((j, k) => (
              <li key={j.title}><button onClick={() => goTo(k)} aria-label={`Step ${k + 1}: ${j.title}`} aria-current={k === i ? 'step' : undefined} className="flex h-4 w-8 items-center justify-end">
                <span className={`block h-[2px] rounded-full transition-all ${k === i ? 'w-8 bg-white' : 'w-4 bg-white/40 hover:bg-white/70'}`} />
              </button></li>
            ))}
          </ol>

          <div className="glass relative z-10 m-3 flex flex-col items-start justify-between gap-4 rounded-3xl p-4 sm:m-6 sm:flex-row sm:items-center sm:p-5 sm:pl-8">
            <p className="display text-xl sm:text-3xl">Let's build something together.</p>
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium transition hover:bg-neon hover:text-black">
              Start a conversation <ArrowUpRight size={16} className="transition group-hover:rotate-12" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <div id="experience">
      <Journey />
      <Section eyebrow="Experience" title="Where I've worked.">
        <div className="border-t border-black/15">
          {experience.map((e, k) => (
            <Reveal key={e.role} delay={k * 0.08}>
              <article className="grid gap-6 border-b border-black/15 py-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14 lg:py-14">
                <div>
                  {e.current && <span className="mb-4 inline-block rounded-full bg-neon px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-black">Current</span>}
                  <h3 className="display text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.05]">{e.role}</h3>
                  <p className="mt-3 text-lg text-zinc-700">{e.company}{e.place && <span className="text-zinc-500"> · {e.place}</span>}</p>
                  <p className="mt-1 font-mono text-xs text-zinc-500">{e.period}</p>
                  {e.note && <p className="mt-3 text-sm text-emerald-700">{e.note}</p>}
                </div>
                <ul className="space-y-4 text-lg leading-relaxed text-zinc-700">
                  {e.points.map((p) => <li key={p} className="flex gap-3"><i className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />{p}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  )
}
