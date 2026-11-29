import { abilities, skillGroups } from '../data'
import { Reveal, SplitText, TechIcon } from './ui'

export default function Skills() {
  return (
    <section id="skills" className="gutter relative py-24 md:py-36">
      <div className="wrap">
        <SplitText text="Skills" className="mb-12 font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-tight" />
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((g, k) => (
            <Reveal key={g.title} delay={k * 0.06}>
              <div className="spot h-full rounded-3xl border border-line-strong bg-panel p-6">
                <h3 className="text-xl font-semibold">{g.title}</h3>
                <p className="mt-1 text-sm text-mute">{g.note}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it.name} className="flex items-center gap-2 rounded-xl border border-line-strong bg-white/[0.03] px-3 py-2 text-sm">
                      <TechIcon tech={it} size={18} />
                      {it.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="mb-6 text-lg font-semibold">สิ่งที่ทำได้</h3>
          </Reveal>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {abilities.map((a, k) => (
              <li key={a}>
                <Reveal delay={(k % 2) * 0.05}>
                  <p className="flex gap-4 border-t border-line py-4">
                    <span className="font-display text-sm text-signal">0{k + 1}</span>
                    {a}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
