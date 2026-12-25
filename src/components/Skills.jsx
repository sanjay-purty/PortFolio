import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects, skillGroups } from '../config/portfolio'
import { TechIcon } from '../lib/icons'
import { Reveal, Section } from './ui'

export default function Skills() {
  const [id, setId] = useState(skillGroups[0].id)
  const group = skillGroups.find((g) => g.id === id)
  const usedIn = (t) => projects.filter((p) => p.tags.includes(t)).map((p) => p.name)
  return (
    <Section id="skills" tone="dark" eyebrow="Skills" title="The stack I build with.">
      <Reveal>
        <div role="tablist" aria-label="Skill categories" className="mb-8 flex flex-wrap gap-2">
          {skillGroups.map((g) => (
            <button key={g.id} role="tab" aria-selected={g.id === id} aria-controls="skill-panel" id={`tab-${g.id}`} onClick={() => setId(g.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm transition-colors ${g.id === id ? 'text-black' : 'border border-white/15 text-zinc-300 hover:border-neon/50'}`}>
              {g.id === id && <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-neon" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{g.label}</span>
            </button>
          ))}
        </div>
      </Reveal>
      <div id="skill-panel" role="tabpanel" aria-labelledby={`tab-${id}`}>
        <AnimatePresence mode="wait">
          <motion.div key={id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            <p className="mb-6 text-lg text-zinc-400">{group.blurb}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((t) => {
                const u = usedIn(t)
                return (
                  <motion.div key={t} whileHover={{ y: -6 }} className="glass group rounded-3xl p-6 transition-colors hover:border-neon/40">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/5 transition group-hover:scale-110 group-hover:border-neon/40"><TechIcon name={t} size={28} /></div>
                    <h3 className="mt-5 display text-2xl">{t}</h3>
                    <p className="mt-2 text-sm text-zinc-500">{u.length ? `Used in ${u.join(', ')}` : 'Part of my toolkit'}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  )
}
