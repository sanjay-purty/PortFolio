import './header.css'
import './githubProjects.js'
import { start } from './router.js'

// Navbar behaviour (mounted once, never re-created)
const burger = document.querySelector('#site-header .burger')
const mnav = document.getElementById('mnav')
burger.addEventListener('click', () => {
  const open = mnav.classList.toggle('open')
  burger.setAttribute('aria-expanded', open)
})
mnav.addEventListener('click', (e) => {
  if (e.target.closest('a')) { mnav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false') }
})

start()
