import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { profile } from '../data'
import { scrollToId } from '../lenis'

/* แต่ละแถววิ่งวนเอง (CSS marquee) ผ่านหลังรูปโปรไฟล์ */
function NameRow({ text, solid, reverse, seconds }: { text: string; solid?: boolean; reverse?: boolean; seconds: number }) {
  const tone = solid ? 'text-signal' : 'text-transparent [-webkit-text-stroke:1.5px_rgba(167,139,250,0.5)]'
  return (
    <div className="w-full overflow-hidden">
      <div className="w-max">
        <div className={`flex w-max ${reverse ? 'marquee-rev' : 'marquee-track'}`} style={{ animationDuration: `${seconds}s` }}>
          {[0, 1].map((g) => (
            <div
              key={g}
              className={`flex shrink-0 gap-[0.5em] whitespace-nowrap pr-[0.5em] font-display text-[clamp(3rem,15vw,16rem)] font-black leading-[0.92] tracking-tight max-sm:text-[24vw] ${tone}`}
            >
              {[0, 1, 2].map((k) => (
                <span key={k}>{text}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const uiOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0])
  const uiY = useTransform(scrollYProgress, [0, 0.28], ['0px', '40px'])
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25])

  return (
    <section id="top" ref={ref} className="relative h-[230vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="grid-bg absolute inset-0" />
        <motion.div
          style={{ opacity: glowOpacity }}
          className="absolute left-1/2 top-[46%] h-[62vmin] w-[62vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/15 blur-[110px]"
        />
        <h1 className="sr-only">{profile.fullName} — {profile.role}</h1>

        {/* ชื่อวิ่งผ่านหลังรูป */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 flex select-none flex-col justify-center gap-[0.5vw] pb-[6svh]">
          <NameRow text={profile.first} seconds={50} />
          <NameRow text={profile.last} solid reverse seconds={42} />
        </div>

        {/* ตำแหน่ง + แนะนำตัว */}
        <motion.div
          style={reduce ? undefined : { opacity: uiOpacity, y: uiY }}
          className="gutter absolute inset-x-0 bottom-0 z-20 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]"
        >
          <div className="wrap flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <div>
              <p className="font-display text-[clamp(1.35rem,3.6vw,2.6rem)] font-bold leading-[1.1] tracking-tight">{profile.role}</p>
              <p className="mt-2 text-mute">{profile.age} · {profile.university}</p>
            </div>
            <div className="flex max-w-sm flex-col gap-4 md:items-end">
              <p className="hidden text-[0.95rem] text-mute md:block md:text-right">{profile.intro}</p>
              <div className="flex gap-3">
                <button onClick={() => scrollToId('projects')} className="rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-text">
                  ดูโปรเจกต์
                </button>
                <button onClick={() => scrollToId('contact')} className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium transition hover:border-text hover:bg-white/5">
                  ติดต่อ
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
