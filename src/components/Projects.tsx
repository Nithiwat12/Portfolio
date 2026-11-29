import { projects } from '../data'
import { GithubIcon, Reveal, SplitText, TechIcon } from './ui'

export default function Projects() {
  return (
    <section id="projects" className="gutter relative py-24 md:py-36">
      <div className="wrap">
        <SplitText text="Projects" className="mb-12 font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-tight" />
        <div className="grid gap-4 lg:grid-cols-3">
          {projects.map((p, k) => (
            <Reveal key={p.title} delay={k * 0.08}>
              <article className="spot flex h-full flex-col gap-5 rounded-3xl border border-line-strong bg-panel p-6 transition-colors hover:border-signal/60">
                <div className="flex items-center justify-between text-sm text-mute">
                  <span className="font-display text-signal">0{k + 1}</span>
                  <span>{p.year}</span>
                </div>
                <h3 className="font-display text-2xl font-bold leading-tight">{p.title}</h3>
                <p className="text-mute">{p.summary}</p>
                <ul className="flex flex-col gap-2 text-[0.95rem]">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 bg-signal" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-2" aria-label="Tech Stack">
                  {p.stack.map((t) => (
                    <li key={t.name} className="flex items-center gap-1.5 rounded-md border border-line-strong px-2 py-1 text-xs">
                      <TechIcon tech={t} size={14} />
                      {t.name}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-3 pt-2">
                  <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm transition hover:border-text">
                    <GithubIcon size={16} /> โค้ด
                  </a>
                  <a href={p.demo} target="_blank" rel="noreferrer" className="rounded-full bg-signal px-4 py-2 text-sm font-semibold text-ink transition hover:bg-text">
                    ดูเดโม
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
