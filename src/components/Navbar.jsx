import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { contact, nav, person, resume, social } from '../config/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'

const ids = nav.map((n) => n.id)

export default function Navbar() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const label = nav.find((n) => n.id === active)?.label ?? 'Menu'

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [open])

  const pill = 'rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-xl'
  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between p-4 sm:p-8">
        <nav aria-label="Primary" className="pointer-events-auto flex items-center gap-2">
          <a href="#home" aria-label={`${person.name} — home`} className={`${pill} grid h-10 w-10 place-items-center font-display text-lg font-semibold text-neon`}>S</a>
          <button onClick={() => setOpen(true)} aria-expanded={open} aria-controls="menu-overlay" className={`${pill} flex h-10 items-center gap-2 px-4 text-sm font-medium`}>
            <Menu size={15} /> <span key={label} className="min-w-[4.5rem] text-left">{label}</span>
          </button>
        </nav>
        <div className="pointer-events-auto flex items-center gap-2">
          {resume.url && (
            <a href={resume.url} download={resume.filename} className={`${pill} hidden h-10 items-center gap-2 px-4 text-sm sm:flex`}><Download size={14} /> Resume</a>
          )}
          <a href="#contact" className="flex h-10 items-center rounded-full bg-white px-4 text-sm font-medium text-black shadow-lg ring-1 ring-black/10 transition hover:bg-neon">Let's talk</a>
        </div>
      </header>

      {/* Side progress dashes */}
      <ul className="pointer-events-auto fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex" aria-label="Section progress">
        {nav.map((n) => (
          <li key={n.id}>
            <a href={`#${n.id}`} aria-label={n.label} title={n.label} className="group flex h-4 items-center">
              <span className={`block h-[2px] rounded-full bg-zinc-500 mix-blend-difference transition-all ${active === n.id ? 'w-6 bg-white' : 'w-3 opacity-60 group-hover:w-5'}`} />
            </a>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open && (
          <motion.div id="menu-overlay" role="dialog" aria-modal="true" aria-label="Site menu" initial={{ clipPath: 'inset(0 0 100% 0 round 2rem)' }} animate={{ clipPath: 'inset(0 0 0% 0 round 0rem)' }} exit={{ clipPath: 'inset(0 0 100% 0 round 2rem)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-[60] overflow-y-auto bg-ink text-white">
            <div className="mx-auto flex min-h-full max-w-7xl flex-col px-5 py-4 sm:px-8 sm:py-8">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-semibold tracking-[0.2em]">{person.shortName}<span className="text-neon">.</span></span>
                <button onClick={() => setOpen(false)} className={`${pill} flex h-10 items-center gap-2 px-4 text-sm`} autoFocus><X size={15} /> Close</button>
              </div>
              <ul className="my-auto py-10">
                {nav.map((n, i) => (
                  <motion.li key={n.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.6 }} className="border-b border-white/10">
                    <a href={`#${n.id}`} onClick={() => setOpen(false)} className="group flex items-baseline justify-between py-3 sm:py-4">
                      <span className={`display text-[clamp(2.5rem,9vw,6.5rem)] leading-none transition-colors group-hover:text-neon ${active === n.id ? 'text-neon' : ''}`}>{n.label}</span>
                      <span className="font-mono text-xs text-zinc-500">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-zinc-400">
                <div className="flex flex-wrap gap-5">
                  <a className="inline-flex items-center gap-1 hover:text-neon" href={social.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>
                  <a className="inline-flex items-center gap-1 hover:text-neon" href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
                  <a className="hover:text-neon" href={social.email}>{contact.email}</a>
                </div>
                {resume.url && <a href={resume.url} download={resume.filename} className="inline-flex items-center gap-2 rounded-full bg-neon px-5 py-2.5 font-medium text-black"><Download size={15} /> Download Resume</a>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
