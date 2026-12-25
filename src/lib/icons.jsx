import {
  siReact, siJavascript, siNodedotjs, siExpress, siMongodb, siHtml5, siCss,
  siPhp, siMysql, siFlutter, siDart, siGit, siGithub, siPostman, siSupabase, siTailwindcss,
} from 'simple-icons'
import { Code2, Network, Plug } from 'lucide-react'

const MAP = {
  'React.js': siReact, JavaScript: siJavascript, 'Node.js': siNodedotjs, 'Express.js': siExpress,
  MongoDB: siMongodb, HTML5: siHtml5, CSS3: siCss, PHP: siPhp, MySQL: siMysql, Flutter: siFlutter,
  Dart: siDart, Git: siGit, GitHub: siGithub, Postman: siPostman, Supabase: siSupabase,
  'Tailwind CSS': siTailwindcss,
}
const isDark = (hex) => {
  const n = parseInt(hex, 16)
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) < 60
}
const FALLBACK = { 'VS Code': Code2, Networking: Network, 'REST APIs': Plug }

export function TechIcon({ name, size = 22, mono = false, onLight = false, className = '' }) {
  const si = MAP[name]
  if (si) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 24 24" width={size} height={size} className={className}
        fill={mono ? 'currentColor' : `#${isDark(si.hex) ? (onLight ? '0a0a0a' : 'ffffff') : si.hex}`}>
        <path d={si.path} />
      </svg>
    )
  }
  const Icon = FALLBACK[name] || Code2
  return <Icon size={size} aria-label={name} className={className} />
}

export const GithubGlyph = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d={siGithub.path} /></svg>
)
export const LinkedinGlyph = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
)
