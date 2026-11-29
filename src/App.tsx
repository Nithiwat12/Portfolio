import { useEffect } from 'react'
import { useReducedMotion } from 'motion/react'
import { initLenis } from './lenis'
import FloatingPhoto from './components/FloatingPhoto'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Info from './components/Info'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    return initLenis()
  }, [reduce])

  useEffect(() => {
    const h = (e: PointerEvent) => {
      const root = document.documentElement.style
      root.setProperty('--cx', `${e.clientX}px`)
      root.setProperty('--cy', `${e.clientY}px`)
      const el = (e.target as Element).closest?.('.spot') as HTMLElement | null
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', h, { passive: true })
    return () => window.removeEventListener('pointermove', h)
  }, [])

  return (
    <div className="relative">
      <div className="cursor-glow" aria-hidden="true" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-ice/10 blur-[140px]" />
        <div className="absolute -right-40 top-2/3 h-[30rem] w-[30rem] rounded-full bg-signal/[0.07] blur-[140px]" />
      </div>
      <FloatingPhoto />
      <Nav />
      <main>
        <Hero />
        <Info />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}
