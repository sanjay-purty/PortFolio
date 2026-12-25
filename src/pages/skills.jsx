import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SkillsPage from '../sections/Skills/SkillsPage.jsx'
import css from '../sections/Skills/skills.css?inline'

// Skills page: the stylesheet is injected on init and removed on destroy so it cannot leak into other pages.
export function init(root) {
  const style = document.createElement('style')
  style.dataset.pg = 'skills'
  style.textContent = css
  document.head.appendChild(style)
  const app = createRoot(root)
  app.render(<StrictMode><SkillsPage /></StrictMode>)
  return function destroy() {
    app.unmount()
    style.remove()
  }
}
