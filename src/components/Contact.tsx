import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { contact, profile } from '../data'
import { GithubIcon, LinkedinIcon, MailIcon, Reveal, SplitText } from './ui'

function fallbackCopy(text: string, done: () => void) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try {
    if (document.execCommand('copy')) done()
  } catch {
    /* ignore */
  }
  ta.remove()
}

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null)
  const copy = (text: string, key: string) => {
    const done = () => {
      setCopied(key)
      setTimeout(() => setCopied(null), 2000)
    }
    try {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done))
    } catch {
      fallbackCopy(text, done)
    }
  }
  return { copied, copy }
}

function LinkRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode
  label: string
  value: string
  href: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-4 border-t border-line py-4 transition-colors hover:border-signal/70"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line-strong text-mute transition group-hover:border-signal group-hover:text-signal">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-mute">{label}</span>
        <span className="block truncate font-medium transition-transform duration-500 group-hover:translate-x-1">{value}</span>
      </span>
    </a>
  )
}

const field =
  'w-full border-0 border-b border-line-strong bg-transparent py-3 text-base text-text placeholder:text-mute/60 transition-colors focus:border-signal focus:outline-none'

export default function Contact() {
  const { copied, copy } = useCopy()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [ready, setReady] = useState(false)

  const composed = `ถึง ${profile.fullName}\nจาก: ${form.name} <${form.email}>\n\n${form.message}`

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'กรอกชื่อของคุณ'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'กรอกอีเมลให้ถูกต้อง เช่น name@example.com'
    if (form.message.trim().length < 10) next.message = 'พิมพ์ข้อความอย่างน้อย 10 ตัวอักษร'
    setErrors(next)
    if (Object.keys(next).length === 0) setReady(true)
  }

  return (
    <section id="contact" className="gutter relative pb-24 pt-28 md:pt-40">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[50vmin] w-[50vmin] -translate-x-1/2 rounded-full bg-signal/10 blur-[120px]" aria-hidden="true" />
      <div className="wrap relative">
        <SplitText
          text="Contact"
          className="font-display text-[clamp(2.75rem,10vw,8rem)] font-black leading-[0.95] tracking-tight"
        />
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-xl text-lg text-mute">
            มีโปรเจกต์ที่อยากสร้างด้วยกัน หรืออยากคุยเรื่องงาน ส่งข้อความมาได้เลย
          </p>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div className="min-w-0">
            <Reveal>
              <p className="text-sm text-mute">อีเมล</p>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
                <p className="select-all break-all font-display text-[clamp(1.25rem,3vw,1.9rem)] font-bold tracking-tight">
                  {contact.email}
                </p>
                <button
                  type="button"
                  onClick={() => copy(contact.email, 'email')}
                  className="rounded-full border border-line-strong px-4 py-1.5 text-sm transition hover:border-signal hover:text-signal"
                >
                  {copied === 'email' ? 'คัดลอกแล้ว' : 'คัดลอก'}
                </button>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <LinkRow icon={<MailIcon />} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
              <LinkRow icon={<GithubIcon />} label="GitHub" value={contact.github.label} href={contact.github.href} />
              <LinkRow icon={<LinkedinIcon />} label="LinkedIn" value={contact.linkedin.label} href={contact.linkedin.href} />
              <div className="border-t border-line" />
            </Reveal>
          </div>

          
        </div>

        <footer className="mt-28 flex flex-col gap-2 border-t border-line pt-8 text-sm text-mute md:flex-row md:justify-between">
          <p>© 2026 {profile.fullName}</p>
          <p>สร้างด้วย React, TypeScript, Tailwind CSS และ Vite</p>
        </footer>
      </div>
    </section>
  )
}
