import type { CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'
import { skills } from '../data'
import type { Skill } from '../data'
import { Reveal, SplitText, TechIcon } from './ui'

function Orbit({ items }: { items: Skill[] }) {
  const n = items.length
  return (
    <div
      className="relative mx-auto aspect-square w-[min(78vw,26rem)]"
      style={{ '--r': 'calc(min(78vw, 26rem) / 2 - 2.4rem)' } as CSSProperties}
      aria-hidden="true"
    >
      <div className="absolute inset-[2.4rem] rounded-full border border-dashed border-line-strong" />
      <div className="absolute inset-[26%] rounded-full border border-line" />
      <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_40px_10px_rgba(255,106,43,0.45)]" />
      <div className="absolute inset-0" style={{ animation: 'orbit 52s linear infinite' }}>
        {items.map((s, k) => {
          const deg = (360 / n) * k - 90
          return (
            <div
              key={s.name}
              className="absolute left-1/2 top-1/2 -ml-7 -mt-7 h-14 w-14"
              style={{ transform: `rotate(${deg}deg) translateX(var(--r)) rotate(${-deg}deg)` }}
            >
              <div
                className="grid h-full w-full place-items-center rounded-2xl border border-line-strong bg-panel"
                style={{ animation: 'orbit-rev 52s linear infinite' }}
              >
                <TechIcon tech={s} size={28} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function TechStack() {
  const reduce = useReducedMotion()

  // สกิลที่มี desc = สกิลหลัก, ที่เหลือ = ชิปในแถบเลื่อน (แก้ที่ src/data.ts)
  const core = skills.filter((s) => s.desc)
  const chips = skills.filter((s) => !s.desc)
  const half = Array.from({ length: Math.max(1, Math.ceil(10 / Math.max(chips.length, 1))) }, () => chips).flat()
  const loop = [...half, ...half]

  return (
    <section id="stack" className="relative py-28 md:py-40">
      <div className="gutter">
        <div className={`wrap grid gap-16 ${core.length ? 'lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20' : ''}`}>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SplitText
              text="Tech Stack"
              className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-tight"
            />
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-sm text-mute">
                เครื่องมือหลักที่ใช้สร้างเว็บทุกชิ้นงาน เลือกจากความเร็วในการทำงานและความง่ายในการดูแลระยะยาว
              </p>
            </Reveal>
            {core.length > 0 && (
              <div className="mt-12">
                <Orbit items={core} />
              </div>
            )}
          </div>

          {core.length > 0 && (
            <ul className="min-w-0">
              {core.map((s, k) => (
                <li key={s.name}>
                  <Reveal delay={0.05}>
                    <div className="group relative grid grid-cols-[4.5rem_1fr] items-center gap-5 border-b border-line py-7 transition-colors hover:border-signal/60 sm:grid-cols-[5rem_1fr] sm:gap-7">
                      <div
                        className="floaty grid h-[4.5rem] w-[4.5rem] place-items-center rounded-2xl border border-line-strong bg-white/[0.04] transition duration-500 group-hover:-rotate-6 group-hover:border-signal/70 group-hover:bg-white/[0.08] sm:h-20 sm:w-20"
                        style={{ animationDelay: `${k * -0.9}s` }}
                      >
                        <TechIcon tech={s} size={38} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-3">
                          <h3 className="text-xl font-semibold">{s.name}</h3>
                          {s.label && <span className="text-sm font-medium text-signal">{s.label}</span>}
                        </div>
                        <p className="mt-1.5 text-mute">{s.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {chips.length > 0 && (
        <div className="mt-24 overflow-hidden border-y border-line py-6" aria-label="เครื่องมือที่ใช้ร่วมกัน">
          <div className={`flex w-max gap-4 ${reduce ? '' : 'marquee-track'}`}>
            {loop.map((s, k) => (
              <div
                key={k}
                className="flex items-center gap-3 rounded-full border border-line-strong bg-panel px-5 py-2.5"
                aria-hidden={k >= half.length}
              >
                <TechIcon tech={s} size={22} />
                <span className="whitespace-nowrap text-sm font-medium">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
