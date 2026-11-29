import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import photo from '../assets/profile.jpg'
import { profile } from '../data'

const CHAMFER = '[clip-path:polygon(0_0,calc(100%-30px)_0,100%_30px,100%_100%,30px_100%,0_calc(100%-30px))]'

/* รูปโปรไฟล์ลอยแบบ fixed: เริ่มที่กลางหน้าแรก แล้วเลื่อน/ย่อไปจอดที่ช่อง #about-photo ในส่วน About ตามการเลื่อนหน้า */
export default function FloatingPhoto() {
  const box = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const node = box.current
    if (!node) return
    let raf = 0
    const update = () => {
      raf = 0
      const slot = document.getElementById('about-photo')
      if (!slot) return
      const vw = window.innerWidth
      const vh = window.innerHeight
      // ตำแหน่งเริ่มต้น (ตรงกับ layout ของหน้าแรก)
      const w0 = Math.min(vw * 0.62, vh * 0.52 * 0.8, 26.4 * 16)
      const h0 = w0 * 1.25
      const l0 = (vw - w0) / 2
      const t0 = 56 + (vh - 56 - vh * 0.1 - h0) / 2
      const r = slot.getBoundingClientRect()
      const s0 = r.top + window.scrollY - vh * 1.3 // slot อยู่ตรงนี้ตอนหน้าแรกเลื่อนจบ
      const s1 = vh * 0.62 // ถึงตรงนี้ = รูปจอดสนิท
      const raw = s0 > s1 ? (s0 - r.top) / (s0 - s1) : 1
      const c = Math.min(1, Math.max(0, raw))
      const p = c * c * (3 - 2 * c)
      const x = l0 + (r.left - l0) * p
      const y = t0 + (r.top - t0) * p
      node.style.width = `${w0 + (r.width - w0) * p}px`
      node.style.height = `${h0 + (r.height - h0) * p}px`
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    window.addEventListener('load', queue)
    const t = [setTimeout(queue, 400), setTimeout(queue, 1500)]
    return () => {
      cancelAnimationFrame(raf)
      t.forEach(clearTimeout)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      window.removeEventListener('load', queue)
    }
  }, [])

  return (
    <div ref={box} aria-hidden={false} className="pointer-events-none fixed left-0 top-0 z-10 will-change-transform">
      <motion.div
        initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full w-full"
      >
        <div className={`relative h-full w-full overflow-hidden bg-panel ${CHAMFER}`}>
          <img
            src={photo}
            alt={`ภาพโปรไฟล์ของ ${profile.fullName}`}
            className="h-full w-full object-cover object-[50%_30%] contrast-[1.06] saturate-[0.9]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,rgba(6,10,18,0.6))]" />
        </div>
        <span className="absolute -left-3 -top-3 h-6 w-6 border-l-2 border-t-2 border-signal" />
        <span className="absolute -bottom-3 -right-3 h-6 w-6 border-b-2 border-r-2 border-signal" />
      </motion.div>
    </div>
  )
}
