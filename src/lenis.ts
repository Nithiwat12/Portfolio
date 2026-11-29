import Lenis from 'lenis'

let instance: Lenis | null = null

export function initLenis() {
  instance = new Lenis({ lerp: 0.09, smoothWheel: true })
  let id = 0
  const raf = (t: number) => {
    instance?.raf(t)
    id = requestAnimationFrame(raf)
  }
  id = requestAnimationFrame(raf)
  return () => {
    cancelAnimationFrame(id)
    instance?.destroy()
    instance = null
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (instance) instance.scrollTo(el, { offset: -56, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
