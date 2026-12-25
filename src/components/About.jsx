import { Check } from 'lucide-react'
import { education, experience, person, projects, skillGroups } from '../config/portfolio'
import { Counter, Reveal, Section } from './ui'

// All stats are derived from the config — nothing is hard-coded or invented.
const techCount = new Set(skillGroups.flatMap((g) => g.items)).size
const stats = [
  { n: projects.length, label: 'Projects featured' },
  { n: techCount, label: 'Technologies used' },
  { n: experience.length, label: 'Industry roles' },
  { n: Math.max(1, new Date().getFullYear() - education[0].startYear), label: `Years into my BCA (since ${education[0].startYear})` },
]

export default function About() {
  const edu = education[0]
  return (
    <Section id="about" eyebrow="About" title="A Little About Me">
      <div className="grid border-t border-black/15 lg:grid-cols-2">
        <Reveal className="py-10 lg:border-r lg:border-black/15 lg:py-14 lg:pr-12">
          <p className="display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.1] !font-normal">{person.summary}</p>
        </Reveal>
        <Reveal delay={0.1} className="py-2 lg:py-14 lg:pl-12">
          <ul className="space-y-5">
            {person.about.map((t) => (
              <li key={t} className="flex gap-3 text-lg text-zinc-700"><Check size={20} className="mt-1 shrink-0 text-emerald-600" />{t}</li>
            ))}
          </ul>
          <div className="mt-10 rounded-3xl bg-ink p-7 text-white">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">Education</p>
            <h3 className="display mt-3 text-2xl">{edu.degree}</h3>
            <p className="mt-1 text-zinc-300">{edu.school}</p>
            <p className="mt-4 inline-block rounded-full bg-neon/15 px-3 py-1 font-mono text-xs text-neon">{edu.period}</p>
          </div>
        </Reveal>
      </div>
      <dl className="grid grid-cols-2 border-t border-black/15 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.07} className={`border-black/15 py-10 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i < 3 ? 'lg:border-r' : 'lg:border-r-0'} px-4 sm:px-8 first:pl-0`}>
            <dd className="display text-[clamp(3.5rem,9vw,8rem)] leading-none"><Counter to={s.n} /></dd>
            <dt className="mt-4 max-w-[14rem] text-sm text-zinc-600">{s.label}</dt>
          </Reveal>
        ))}
      </dl>
    </Section>
  )
}
