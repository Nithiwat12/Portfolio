import { motion, useScroll, useSpring } from 'motion/react'
import { scrollToId } from '../lenis'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <header className="fixed inset-x-0 top-[env(safe-area-inset-top,0px)] z-50 border-b border-line/70 bg-ink/65 backdrop-blur-md">
      <div className="gutter">
        <nav className="wrap flex h-14 items-center justify-between" aria-label="เมนูหลัก">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="font-display text-sm font-bold tracking-tight"
          >
            NS<span className="text-signal">.</span>
          </a>
          <ul className="flex items-center gap-1 text-sm text-mute sm:gap-2">
            {links.map((l) => (
              <li key={l.id} className={l.id === 'contact' ? '' : 'hidden sm:block'}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className={
                    l.id === 'contact'
                      ? 'rounded-full border border-signal/70 px-4 py-1.5 text-text transition hover:bg-signal hover:text-ink'
                      : 'rounded-full px-3 py-1.5 transition hover:text-text'
                  }
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <motion.div style={{ scaleX }} className="h-px origin-left bg-signal" />
    </header>
  )
}
