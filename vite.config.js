import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// index.html  = pixel-adventure home page (built from game/home.template.html with `node game/build.mjs`)
// react.html  = the older React site (kept, available at /react.html)
// In a production build, "public/x" links become "/x" because Vite flattens the public folder.
const flattenPublic = {
  name: 'flatten-public',
  apply: 'build',
  transformIndexHtml: (html) => html.replaceAll('href="public/', 'href="/'),
}

// <!--HEADER--> in every page is replaced with src/partials/header.html at build/serve time (one navbar source)
const headerPartial = {
  name: 'header-partial',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace('<!--HEADER-->', () => readFileSync(new URL('./src/partials/header.html', import.meta.url), 'utf8')) },
}

export default defineConfig({
  plugins: [headerPartial, flattenPublic, react(), tailwindcss()],
  server: { proxy: { '/api': 'http://localhost:3001' } },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: { input: { main: 'index.html', skills: 'skills.html', about: 'about.html', projects: 'projects.html', experience: 'experience.html', contact: 'contact.html', react: 'react.html' } },
  },
})
