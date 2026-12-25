import { Mail } from 'lucide-react'
import { contact, nav, person, social } from '../config/portfolio'
import { GithubGlyph, LinkedinGlyph } from '../lib/icons'

export default function Footer() {
  const icon = 'grid h-11 w-11 place-items-center rounded-full border border-white/15 text-zinc-300 transition hover:border-neon/60 hover:text-neon'
  return (
    <footer className="mx-2 mb-2 overflow-hidden rounded-[2rem] bg-ink text-white sm:mx-4 sm:mb-4">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <p className="display text-[18vw] leading-none text-white/[0.06] select-none" aria-hidden="true">{person.shortName}</p>
        <div className="mt-6 grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="#home" className="font-display text-xl font-semibold tracking-[0.2em]">{person.shortName}<span className="text-neon">.</span></a>
            <p className="mt-4 max-w-sm text-zinc-400">{person.name} — {person.role}. BCA undergraduate (2027) from {person.location.split(',')[0]}, building web and mobile apps.</p>
          </div>
          <nav aria-label="Footer"><p className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-500">Navigate</p>
            <ul className="space-y-2">{nav.map((n) => <li key={n.id}><a href={`#${n.id}`} className="text-zinc-300 hover:text-neon">{n.label}</a></li>)}</ul></nav>
          <div><p className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-500">Elsewhere</p>
            <div className="flex gap-2">
              <a className={icon} href={social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubGlyph /></a>
              <a className={icon} href={social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinGlyph /></a>
              <a className={icon} href={social.email} aria-label={`Email ${contact.email}`}><Mail size={18} /></a>
            </div></div>
        </div>
        <p className="mt-14 border-t border-white/10 pt-6 text-sm text-zinc-500">© {new Date().getFullYear()} {person.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
