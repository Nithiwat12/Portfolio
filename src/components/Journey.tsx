import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { activities, experience, learning } from '../data'
import { Reveal, SplitText } from './ui'

export default function Journey() {
  const reduce = useReducedMotion()
  const tl = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: tl, offset: ['start 0.7', 'end 0.6'] })

  return (
    <section id="journey" className="gutter relative py-28 md:py-40">
      <div className="wrap">
        <div className="mb-14 flex flex-col gap-5 md:mb-20 md:flex-row md:items-end md:justify-between">
          <SplitText
            text="Journey"
            className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-tight"
          />
          <Reveal delay={0.2}>
            <p className="max-w-sm text-mute md:text-right">สิ่งที่กำลังศึกษา กิจกรรมที่เข้าร่วม และประสบการณ์การทำงาน</p>
          </Reveal>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          {/* Experience: timeline with scroll-drawn line */}
          <div className="min-w-0">
            <Reveal>
              <h3 className="text-lg font-semibold">ประสบการณ์</h3>
            </Reveal>
            <div ref={tl} className="relative mt-8 pl-8 sm:pl-10">
              <div className="absolute bottom-0 left-[5px] top-2 w-px bg-line" aria-hidden="true" />
              <motion.div
                style={reduce ? undefined : { scaleY: scrollYProgress }}
                className="absolute bottom-0 left-[5px] top-2 w-px origin-top bg-signal"
                aria-hidden="true"
              />
              <ol className="flex flex-col gap-14">
                {experience.map((e) => (
                  <li key={e.period} className="relative">
                    <span
                      className="absolute -left-8 top-2 h-[11px] w-[11px] rounded-full border-2 border-signal bg-ink sm:-left-10"
                      aria-hidden="true"
                    />
                    <Reveal>
                      <p className="text-sm text-signal">{e.period}</p>
                      <h4 className="mt-1 text-2xl font-semibold">{e.role}</h4>
                      <p className="text-mute">{e.org}</p>
                      <ul className="mt-4 flex flex-col gap-2">
                        {e.points.map((pt) => (
                          <li key={pt} className="flex gap-3 text-[0.95rem]">
                            <span className="mt-[0.7em] h-px w-3 shrink-0 bg-mute" aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-16">
            {/* Learning */}
            <div>
              <Reveal>
                <h3 className="text-lg font-semibold">สิ่งที่กำลังศึกษา</h3>
              </Reveal>
              <ul className="mt-6 flex flex-col">
                {learning.map((l, k) => (
                  <li key={l.title}>
                    <Reveal delay={k * 0.05}>
                      <div className="flex gap-4 border-t border-line py-4">
                        <span className="relative mt-2.5 h-2 w-2 shrink-0" aria-hidden="true">
                          <span className="ping-dot absolute inset-0 rounded-full bg-ice" style={{ animationDelay: `${k * 0.4}s` }} />
                          <span className="absolute inset-0 rounded-full bg-ice" />
                        </span>
                        <div>
                          <p className="font-medium">{l.title}</p>
                          <p className="text-sm text-mute">{l.note}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>

            {/* Activities */}
            <div>
              <Reveal>
                <h3 className="text-lg font-semibold">กิจกรรม</h3>
              </Reveal>
              <ul className="mt-6 flex flex-col gap-3">
                {activities.map((a, k) => (
                  <li key={a.title}>
                    <Reveal delay={k * 0.06}>
                      <div className="rounded-2xl border border-line-strong bg-panel p-5 transition-colors hover:border-ice/50">
                        <div className="flex items-baseline justify-between gap-4">
                          <p className="font-medium">{a.title}</p>
                          <span className="text-sm text-mute">{a.year}</span>
                        </div>
                        <p className="mt-1 text-sm text-mute">{a.note}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
