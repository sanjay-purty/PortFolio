import {
  siReact, siJavascript, siHtml5, siTailwindcss, siNodedotjs, siExpress, siPhp, siFlutter,
  siDart, siMongodb, siMysql, siSupabase, siGit, siGithub, siPostman,
} from 'simple-icons'

const ICONS = {
  react: [siReact, '#61DAFB'], javascript: [siJavascript, '#F7DF1E'], html5: [siHtml5, '#E34F26'],
  tailwindcss: [siTailwindcss, '#06B6D4'], nodedotjs: [siNodedotjs, '#5FA04E'], express: [siExpress, '#ffffff'],
  php: [siPhp, '#8892BF'], flutter: [siFlutter, '#54C5F8'], dart: [siDart, '#2BB7F6'],
  mongodb: [siMongodb, '#47A248'], mysql: [siMysql, '#5D9CCB'], supabase: [siSupabase, '#3ECF8E'],
  git: [siGit, '#F05032'], github: [siGithub, '#ffffff'], postman: [siPostman, '#FF6C37'],
}

export function Icon({ id, size }) {
  const style = size ? { width: size, height: size } : undefined
  if (id === 'vscode') {
    return (
      <svg viewBox="0 0 24 24" style={style} fill="none" stroke="#3aa0f0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
      </svg>
    )
  }
  const [icon, color] = ICONS[id]
  return (
    <svg viewBox="0 0 24 24" style={style} aria-hidden="true"><path fill={color} d={icon.path} /></svg>
  )
}
