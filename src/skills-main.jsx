import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SkillsPage from './sections/Skills/SkillsPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SkillsPage />
  </StrictMode>,
)
