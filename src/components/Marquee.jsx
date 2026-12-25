import { marquee } from '../config/portfolio'
import { TechIcon } from '../lib/icons'

/** Ticker modelled on the reference's stock strip, with technologies instead of tickers. */
export default function Marquee({ className = '' }) {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {marquee.map((t) => (
        <li key={t} className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-zinc-300">
          <TechIcon name={t} size={16} /> {t}
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`marquee ${className}`} role="region" aria-label="Technologies I work with">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex">{row(false)}{row(true)}</div>
      </div>
    </div>
  )
}
