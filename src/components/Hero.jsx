import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { person, resume } from '../config/portfolio'
import { Button } from './ui'
import Marquee from './Marquee'

const chips = [
  { t: 'Live in production', b: 'BSafeLinkR', cls: 'right-[6%] top-[28%]', d: 0 },
  { t: 'Graduating', b: "BCA '27", cls: 'right-[10%] top-[62%]', d: 0.6 },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  let w = 0
  return (
    <section id="home" ref={ref} className="relative isolate m-2 flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden rounded-[2rem] bg-ink text-white sm:m-4 sm:min-h-[calc(100svh-2rem)]">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10 lg:left-[32%]">
        <img src={person.photo} alt={`Portrait of ${person.name}`} width="800" height="800" fetchPriority="high" className="h-full w-full object-cover object-[50%_18%] opacity-70 lg:opacity-90" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/30 to-ink/40 lg:bg-gradient-to-r lg:from-ink lg:via-ink/60 lg:to-transparent" />
      <div className="dots absolute inset-0 -z-10 opacity-40" />
      <div className="absolute -left-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-neon/10 blur-[120px]" />

      <Marquee className="mt-20 sm:mt-24" />

      {chips.map((c) => (
        <motion.div key={c.b} className={`glass absolute z-10 hidden rounded-2xl px-4 py-3 sm:block ${c.cls}`} animate={{ y: [0, -10, 0] }} transition={{ duration: 6, delay: c.d, repeat: Infinity, ease: 'easeInOut' }}>
          <p className="text-xs text-zinc-300">{c.t}</p>
          <p className="display text-lg">{c.b}</p>
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto mt-auto w-full max-w-[100rem] px-5 pb-8 pt-16 sm:px-10 sm:pb-12">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs text-zinc-200">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-neon" /></span>
          {person.availability}
        </motion.div>
        <h1 className="display text-[clamp(2.9rem,9.5vw,9.5rem)] leading-[0.92]">
          {person.heroTitle.map((line, li) => (
            <span key={li} className="block overflow-hidden pb-[0.06em]">
              {line.split(' ').map((word) => {
                const i = w++
                return (
                  <motion.span key={i} className={`mr-[0.22em] inline-block ${li === 2 ? 'text-neon' : ''}`}
                    initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>{word}</motion.span>
                )
              })}
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-zinc-300">{person.heroSubtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Button href="#projects" icon={<ArrowDown size={16} />}>Explore My Work</Button>
            {resume.url
              ? <Button href={resume.url} download={resume.filename} variant="ghost" icon={<Download size={16} />}>Download Resume</Button>
              : <Button disabled disabledLabel="Resume coming soon" />}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
