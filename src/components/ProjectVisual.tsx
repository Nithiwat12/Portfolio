import { motion, useReducedMotion } from 'motion/react'
import type { Project } from '../data'

const faint = 'rgba(255,255,255,0.045)'
const dim = 'rgba(142,153,173,0.45)'

function Dashboard({ id }: { id: string }) {
  const reduce = useReducedMotion()
  const line = 'M84 214 C120 204 134 150 170 164 S232 112 268 128 S340 70 408 86'
  return (
    <svg viewBox="0 0 440 270" className="block w-full" role="img" aria-label="ตัวอย่างหน้าแดชบอร์ด">
      <defs>
        <linearGradient id={`area-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.32" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="56" height="270" rx="10" fill={faint} />
      {[18, 48, 78, 108].map((y) => (
        <rect key={y} x="14" y={y} width="28" height="8" rx="4" fill={dim} />
      ))}
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={70 + k * 124} y="10" width="114" height="58" rx="10" fill={faint} />
          <rect x={82 + k * 124} y="22" width="40" height="6" rx="3" fill={dim} />
          <rect x={82 + k * 124} y="40" width={56 + k * 10} height="12" rx="4" fill="currentColor" opacity={k === 0 ? 1 : 0.55} />
        </g>
      ))}
      <rect x="70" y="80" width="362" height="182" rx="12" fill={faint} />
      {[110, 150, 190, 230].map((y) => (
        <line key={y} x1="84" x2="420" y1={y} y2={y} stroke="rgba(142,197,255,0.1)" />
      ))}
      <path d={`${line} L408 238 L84 238 Z`} fill={`url(#area-${id})`} />
      <motion.path
        d={line}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      />
      <circle cx="408" cy="86" r="5" fill="currentColor" />
    </svg>
  )
}

function Store() {
  const planets = [
    { c: 'currentColor', o: 1 },
    { c: '#e7ebf3', o: 0.85 },
    { c: 'currentColor', o: 0.5 },
  ]
  return (
    <svg viewBox="0 0 440 270" className="block w-full" role="img" aria-label="ตัวอย่างหน้าร้านค้า">
      <rect x="0" y="0" width="440" height="78" rx="12" fill={faint} />
      <rect x="18" y="18" width="150" height="12" rx="6" fill="#e7ebf3" />
      <rect x="18" y="40" width="104" height="7" rx="3.5" fill={dim} />
      <rect x="18" y="56" width="62" height="12" rx="6" fill="currentColor" />
      <circle cx="376" cy="39" r="22" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" />
      <circle cx="376" cy="39" r="9" fill="currentColor" />
      {planets.map((p, k) => (
        <g key={k}>
          <rect x={k * 148} y="92" width="136" height="170" rx="12" fill={faint} />
          <circle cx={k * 148 + 68} cy="150" r="30" fill={p.c} opacity={p.o} />
          <ellipse cx={k * 148 + 68} cy="150" rx="48" ry="9" fill="none" stroke="rgba(231,235,243,0.4)" transform={`rotate(-16 ${k * 148 + 68} 150)`} />
          <rect x={k * 148 + 14} y="212" width="70" height="7" rx="3.5" fill="#e7ebf3" opacity="0.8" />
          <rect x={k * 148 + 14} y="228" width="38" height="7" rx="3.5" fill={dim} />
          <rect x={k * 148 + 98} y="222" width="24" height="24" rx="12" fill="currentColor" />
        </g>
      ))}
    </svg>
  )
}

function Landing() {
  return (
    <svg viewBox="0 0 440 270" className="block w-full" role="img" aria-label="ตัวอย่างหน้า Landing page">
      <rect x="0" y="0" width="440" height="270" rx="12" fill={faint} />
      <rect x="28" y="40" width="250" height="26" rx="13" fill="#e7ebf3" />
      <rect x="28" y="78" width="190" height="26" rx="13" fill="#e7ebf3" opacity="0.55" />
      <rect x="28" y="124" width="160" height="8" rx="4" fill={dim} />
      <rect x="28" y="142" width="126" height="8" rx="4" fill={dim} />
      <rect x="28" y="176" width="92" height="30" rx="15" fill="currentColor" />
      <circle cx="338" cy="104" r="78" fill="none" stroke="rgba(142,197,255,0.25)" strokeDasharray="3 6" />
      <circle cx="338" cy="104" r="46" fill="none" stroke="rgba(142,197,255,0.4)" />
      <circle cx="338" cy="104" r="14" fill="currentColor" opacity="0.9" />
      <g style={{ transformOrigin: '338px 104px', animation: 'orbit 14s linear infinite' }}>
        <circle cx="416" cy="104" r="7" fill="#e7ebf3" />
      </g>
      <g style={{ transformOrigin: '338px 104px', animation: 'orbit-rev 9s linear infinite' }}>
        <circle cx="338" cy="58" r="5" fill="currentColor" />
      </g>
      <rect x="28" y="232" width="384" height="3" rx="1.5" fill="rgba(142,197,255,0.15)" />
      <rect x="28" y="232" width="150" height="3" rx="1.5" fill="currentColor" />
    </svg>
  )
}

export default function ProjectVisual({ project }: { project: Project }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-line-strong bg-ink"
      style={{ color: project.tone }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(circle at 78% 12%, ${project.tone}2e, transparent 58%)` }}
      />
      <div className="relative flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="ml-3 h-4 w-40 max-w-[50%] rounded bg-line" />
      </div>
      <div className="relative p-4">
        {project.kind === 'dashboard' && <Dashboard id={project.id} />}
        {project.kind === 'store' && <Store />}
        {project.kind === 'landing' && <Landing />}
      </div>
    </div>
  )
}
