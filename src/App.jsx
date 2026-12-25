import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

const skipPreloader = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('preloaded') === '1'

export default function App() {
  const [ready, setReady] = useState(skipPreloader)
  const done = useCallback(() => { sessionStorage.setItem('preloaded', '1'); setReady(true) }, [])
  return (
    <>
      <AnimatePresence>{!ready && <Preloader key="pl" onDone={done} />}</AnimatePresence>
      {ready && (
        <>
          <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-neon focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <FAQ />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  )
}
