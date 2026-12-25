import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { person } from '../config/portfolio'

export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const c = animate(0, 100, {
      duration: 1.7, ease: 'easeInOut', onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    })
    return () => { c.stop(); document.body.style.overflow = '' }
  }, [onDone])
  return (
    <motion.div className="fixed inset-0 z-[100] bg-ink text-white" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.7 }} role="status" aria-label={`Loading ${pct}%`}>
      <p className="display absolute left-5 top-1/2 max-w-[9rem] -translate-y-1/2 text-lg leading-tight sm:left-8 sm:max-w-xs sm:text-2xl">Building digital experiences that make an impact.</p>
      <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2.2rem] border border-white/15 bg-white/[0.03]">
        <span className="display text-5xl text-neon">S</span>
      </div>
      <p className="display absolute right-5 top-1/2 -translate-y-1/2 text-lg sm:right-8 sm:text-2xl">{person.name}</p>
      <p className="absolute bottom-[12%] left-1/2 -translate-x-1/2 font-mono text-sm text-zinc-400">{pct}%</p>
    </motion.div>
  )
}
