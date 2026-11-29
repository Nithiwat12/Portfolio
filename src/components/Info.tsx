import { profile } from '../data'
import { Reveal, SplitText } from './ui'

const cards = [
  { label: 'ชื่อ', value: profile.fullName, span: 'sm:col-span-2', big: true },
  { label: 'อายุ', value: profile.age },
  { label: 'ชั้นปี', value: profile.year },
  { label: 'มหาวิทยาลัย', value: profile.university, span: 'sm:col-span-2' },
  { label: 'คณะ / สาขา', value: profile.faculty, span: 'sm:col-span-2' },
]

export default function Info() {
  return (
    <section id="about" className="gutter relative py-24 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-20">
        <div>
          <SplitText text="About" className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-tight" />
          <Reveal delay={0.15}>
            <p className="mt-6 text-lg leading-relaxed text-mute">{profile.intro}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel px-4 py-2 text-sm">
              <span className="relative h-2 w-2" aria-hidden="true">
                <span className="ping-dot absolute inset-0 rounded-full bg-signal" />
                <span className="absolute inset-0 rounded-full bg-signal" />
              </span>
              {profile.status}
            </p>
          </Reveal>
          {/* ช่องจอดของรูปโปรไฟล์ (FloatingPhoto เลื่อนมาจอดตรงนี้) */}
          <div id="about-photo" className="mt-12 aspect-[4/5] w-full max-w-[17rem]" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map((c, k) => (
            <Reveal key={c.label} delay={k * 0.06} className={c.span}>
              <div className="spot group h-full rounded-3xl border border-line-strong bg-gradient-to-br from-panel to-ink p-6 transition-colors hover:border-signal/60 md:p-7">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.2em] text-signal">{c.label}</p>
                  <span className="font-display text-xs text-mute">0{k + 1}</span>
                </div>
                <p className={`mt-6 font-display font-bold leading-tight tracking-tight ${c.big ? 'text-[clamp(1.6rem,3.4vw,2.6rem)]' : 'text-xl md:text-2xl'}`}>
                  {c.value}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
