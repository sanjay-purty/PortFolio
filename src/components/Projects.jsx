import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'
import { projects, social } from '../config/portfolio'
import { fetchPublicRepos, getUnlistedRepos, repoCover } from '../lib/githubRepos'
import { TechIcon, GithubGlyph } from '../lib/icons'
import { Button, Reveal, Section } from './ui'

const hues = [150, 190, 265, 35, 215]

function Cover({ p, i, big }) {
  if (p.image) return <img src={p.image} alt={`${p.name} project cover`} loading="lazy" className="h-full w-full object-cover" />
  const h = hues[i % hues.length]
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink" style={{ backgroundImage: `radial-gradient(circle at 25% 20%, hsl(${h} 80% 30% / .6), transparent 55%)` }}>
      <div className="dots absolute inset-0 opacity-70" />
      <span className="absolute left-5 top-4 font-mono text-[10px] uppercase tracking-widest text-white/40">{String(i + 1).padStart(2, '0')}</span>
      <span className={`display absolute inset-0 grid place-items-center px-6 text-center text-white/90 ${big ? 'text-[clamp(2.5rem,6vw,5rem)]' : 'text-3xl'}`}>{p.name}</span>
      <span className="absolute bottom-3 right-4 rounded-full border border-dashed border-white/25 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-white/50">Screenshot to be added</span>
    </div>
  )
}

function Links({ p, light }) {
  const gh = light ? 'ghostLight' : 'ghost'
  return (
    <div className="flex flex-wrap gap-2">
      {p.live
        ? <Button href={p.live} variant={light ? 'primary' : 'primary'} icon={<ExternalLink size={15} />} className="!px-4 !py-2">Live Demo</Button>
        : <Button disabled disabledLabel="Live demo: not available" className="!px-4 !py-2" />}
      {p.repo
        ? <Button href={p.repo} variant={gh} icon={<GithubGlyph size={15} />} className="!px-4 !py-2">GitHub</Button>
        : <Button href={social.github} variant={gh} icon={<GithubGlyph size={15} />} className="!px-4 !py-2" title="Repository link not added yet — opens GitHub profile">GitHub profile</Button>}
    </div>
  )
}

function Modal({ p, i, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    ref.current?.focus()
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; prev?.focus?.() }
  }, [onClose])
  return (
    <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-black/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-ink text-white outline-none">
        <button onClick={onClose} aria-label="Close project details" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/60 hover:bg-black"><X size={18} /></button>
        <div className="aspect-[16/8]"><Cover p={p} i={i} big /></div>
        <div className="p-7">
          <p className="font-mono text-xs uppercase tracking-widest text-neon">{p.kind}</p>
          <h3 className="display mt-2 text-4xl">{p.name}</h3>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-zinc-300 marker:text-neon">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs"><TechIcon name={t} size={14} />{t}</span>)}</div>
          <div className="mt-7"><Links p={p} /></div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [open, setOpen] = useState(null)
  const [githubRepos, setGithubRepos] = useState([])
  useEffect(() => {
    let active = true
    fetchPublicRepos()
      .then((repos) => { if (active) setGithubRepos(getUnlistedRepos(repos, projects)) })
      .catch((error) => console.warn('Could not load public GitHub repositories.', error))
    return () => { active = false }
  }, [])
  const liveProjects = githubRepos.map((repo) => ({
    id: `github-${repo.id}`,
    name: repo.name,
    kind: 'Public GitHub repository',
    short: repo.description || 'Public repository on GitHub. Open the repository to explore its files and documentation.',
    details: [repo.description || 'Public repository on GitHub.', 'This project is listed automatically from Sanjay Purty’s public GitHub repositories.'],
    tags: [repo.language, ...(repo.topics || []).slice(0, 3)].filter(Boolean),
    repo: repo.html_url,
    live: repo.homepage || null,
    image: repoCover(repo),
  }))
  const allProjects = [...projects, ...liveProjects]
  return (
    <Section id="projects" eyebrow="Project Stories" title="Real products. Real stacks.">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08} className={i === 0 ? 'md:col-span-2' : ''}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]">
              <button onClick={() => setOpen(i)} aria-label={`View details of ${p.name}`} className={`block w-full overflow-hidden text-left ${i === 0 ? 'aspect-[16/7]' : 'aspect-[16/9]'}`}>
                <div className="h-full w-full transition-transform duration-700 group-hover:scale-105"><Cover p={p} i={i} big={i === 0} /></div>
              </button>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-700">{p.kind}</p>
                <h3 className="display mt-2 text-3xl">{p.name}</h3>
                <p className="mt-2 flex-1 text-zinc-600">{p.short}</p>
                <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="flex items-center gap-1.5 rounded-full border border-black/10 px-3 py-1 text-xs text-zinc-700"><TechIcon name={t} size={13} onLight />{t}</span>)}</div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Links p={p} light />
                  <button onClick={() => setOpen(i)} className="text-sm text-zinc-500 underline-offset-4 hover:text-black hover:underline">Details →</button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
        {liveProjects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]">
              <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name} repository on GitHub`} className="block aspect-[16/9] overflow-hidden text-left">
                <Cover p={p} i={projects.length + i} />
              </a>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-700">{p.kind}</p>
                <h3 className="display mt-2 text-3xl">{p.name}</h3>
                <p className="mt-2 flex-1 text-zinc-600">{p.short}</p>
                <div className="mt-5 flex flex-wrap gap-2">{p.tags.map((tag) => <span key={tag} className="rounded-full border border-black/10 px-3 py-1 text-xs text-zinc-700">{tag}</span>)}</div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Links p={p} light />
                  <button onClick={() => setOpen(projects.length + i)} className="text-sm text-zinc-500 underline-offset-4 hover:text-black hover:underline">Details →</button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{open !== null && <Modal p={allProjects[open]} i={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  )
}
