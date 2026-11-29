import { useMemo, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import photo from '../assets/profile.jpg'
import { approach, interests, profile } from '../data'
import { Reveal } from './ui'

function segment(text: string): string[] {
  try {
    const seg = new Intl.Segmenter('th', { granularity: 'word' })
    return Array.from(seg.segment(text), (s) => s.segment)
  } catch {
    return text.split(/(\s+)/).filter(Boolean)
  }
}

function Word({ w, range, p, still }: { w: string; range: [number, number]; p: MotionValue<number>; still: boolean }) {
  const o = useTransform(p, range, [0.18, 1])
  if (/^\s+$/.test(w)) return <span className="whitespace-pre-wrap">{w}</span>
  return <motion.span style={still ? undefined : { opacity: o }}>{w}</motion.span>
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.55'] })
  const words = useMemo(() => segment(profile.statement), [])

  return (
    <section id="about" className="gutter relative py-28 md:py-40">
      <div className="wrap grid gap-14 lg:grid-cols-[17rem_1fr] lg:gap-20">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="flex items-center gap-4 lg:flex-col lg:items-start">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border border-line-strong lg:h-56 lg:w-full lg:max-w-[14rem] lg:rounded-[2rem]">
                <img
                  src={photo}
                  alt=""
                  className="h-full w-full object-cover object-[50%_28%] saturate-[0.85]"
                  loading="lazy"
                />
              </div>
              <div>
                <p className="font-display text-base font-bold leading-tight">{profile.fullName}</p>
                <p className="mt-1 text-sm text-mute">{profile.role}</p>
              </div>
            </div>
          </Reveal>
        </aside>

        <div className="min-w-0">
          <h2 className="sr-only">แนะนำตัว</h2>
          <p
            ref={ref}
            className="text-[clamp(1.55rem,3.3vw,2.9rem)] font-medium leading-[1.45] tracking-tight"
          >
            {words.map((w, k) => (
              <Word
                key={k}
                w={w}
                p={scrollYProgress}
                still={reduce}
                range={[(k / words.length) * 0.85, Math.min(1, (k / words.length) * 0.85 + 0.12)]}
              />
            ))}
          </p>

          <div className="mt-24 md:mt-32">
            <Reveal>
              <h3 className="flex items-center gap-3 text-lg font-semibold">
                <span className="h-2.5 w-2.5 bg-signal" aria-hidden="true" />
                สิ่งที่สนใจ
              </h3>
            </Reveal>
            <ul className="mt-6">
              {interests.map((it, k) => (
                <li key={it.title}>
                  <Reveal delay={k * 0.05}>
                    <div className="group flex flex-col gap-2 border-t border-line py-6 transition-colors hover:border-signal/70 md:flex-row md:items-baseline md:justify-between md:gap-10">
                      <p className="text-xl font-semibold transition-transform duration-500 group-hover:translate-x-2 md:text-2xl">
                        {it.title}
                      </p>
                      <p className="max-w-md text-mute [text-wrap:pretty] md:text-right">{it.note}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
              <li className="border-t border-line" aria-hidden="true" />
            </ul>
          </div>

          <div className="mt-24 md:mt-32">
            <Reveal>
              <h3 className="flex items-center gap-3 text-lg font-semibold">
                <span className="h-2.5 w-2.5 bg-signal" aria-hidden="true" />
                แนวทางการพัฒนา
              </h3>
            </Reveal>
            <div className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {approach.map((a, k) => (
                <Reveal key={a.title} delay={(k % 2) * 0.08}>
                  <div>
                    <motion.div
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                      className="mb-4 h-px origin-left bg-ice/50"
                    />
                    <p className="text-lg font-semibold">{a.title}</p>
                    <p className="mt-2 text-mute">{a.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
