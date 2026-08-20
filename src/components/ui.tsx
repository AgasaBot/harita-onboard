// Small shared UI atoms: progress, chips, section headers, empty states.
import type { ReactNode } from 'react'

export function ProgressBar({
  value,
  color = '#0E8494',
  track = '#E3EEE8',
  height = 8,
  label,
}: {
  value: number // 0..1
  color?: string
  track?: string
  height?: number
  label?: string
}) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'progress'}
      className="w-full overflow-hidden rounded-full"
      style={{ background: track, height }}
    >
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  )
}

export function ProgressRing({
  value,
  size = 72,
  stroke = 7,
  color = '#0E8494',
  children,
}: {
  value: number // 0..1
  size?: number
  stroke?: number
  color?: string
  children?: ReactNode
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const v = Math.min(1, Math.max(0, value))
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E3EEE8" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  )
}

export const STATUS_STYLES: Record<string, { bg: string; fg: string; label: string; icon: string }> = {
  'on-track': { bg: '#E8F6F8', fg: '#0B6A77', label: 'On track', icon: '●' },
  ahead: { bg: '#EAF7F0', fg: '#1D683E', label: 'Ahead', icon: '▲' },
  'at-risk': { bg: '#FDEEEC', fg: '#9A3324', label: 'At risk', icon: '⚠' },
  'not-started': { bg: '#EEF0F2', fg: '#5B6570', label: 'Not started', icon: '○' },
}

export function StatusChip({ status }: { status: string }) {
  const s = STATUS_STYLES[status] ?? STATUS_STYLES['on-track']
  return (
    <span className="chip" style={{ background: s.bg, color: s.fg }}>
      <span aria-hidden>{s.icon}</span> {s.label}
    </span>
  )
}

export function SectionTitle({
  kicker,
  title,
  right,
}: {
  kicker?: string
  title: string
  right?: ReactNode
}) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker && (
          <div className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-teal-600">{kicker}</div>
        )}
        <h2 className="font-sans text-xl font-bold text-navy-700 md:text-2xl">{title}</h2>
      </div>
      {right}
    </div>
  )
}

export function ScoreBadge({ score, big = false }: { score: number | null; big?: boolean }) {
  if (score == null) return <span className="text-sm text-navy-300">—</span>
  const color = score >= 80 ? '#1D683E' : score >= 60 ? '#8a6d1c' : '#9A3324'
  const bg = score >= 80 ? '#EAF7F0' : score >= 60 ? '#FBF6EA' : '#FDEEEC'
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg font-bold tabular-nums ${big ? 'px-3 py-1 text-xl' : 'px-2 py-0.5 text-sm'}`}
      style={{ color, background: bg }}
    >
      {score}
    </span>
  )
}
