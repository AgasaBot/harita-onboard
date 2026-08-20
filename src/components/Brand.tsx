// Brand primitives: logo, mosaic motif, avatar.

export function Logo({ dark = false, size = 'md' }: { dark?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const box = size === 'lg' ? 'h-12 w-12 text-3xl' : size === 'sm' ? 'h-8 w-8 text-xl' : 'h-10 w-10 text-2xl'
  const word = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-lg'
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${box} flex items-center justify-center rounded-sm bg-gold-400 font-serif italic font-semibold text-white shadow-sm`}
        aria-hidden
      >
        H
      </div>
      <div className="leading-none">
        <div className={`${word} font-serif font-semibold tracking-[0.18em] ${dark ? 'text-white' : 'text-navy-700'}`}>
          HARITA
        </div>
        <div className={`text-[0.6em] font-sans font-medium tracking-[0.5em] ${dark ? 'text-gold-200' : 'text-gold-600'}`}>
          NICKEL
        </div>
      </div>
    </div>
  )
}

/** Signature mosaic squares, as on Harita's Instagram templates. */
export function Mosaic({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  const cells = flip
    ? [
        { x: 0, y: 12, c: '#0E8494' },
        { x: 12, y: 0, c: '#C9A24B' },
        { x: 24, y: 12, c: '#2FAC66' },
        { x: 12, y: 24, c: '#0E8494' },
        { x: 36, y: 0, c: '#2FAC66' },
      ]
    : [
        { x: 0, y: 0, c: '#C9A24B' },
        { x: 12, y: 12, c: '#0E8494' },
        { x: 24, y: 0, c: '#2FAC66' },
        { x: 36, y: 12, c: '#C9A24B' },
        { x: 24, y: 24, c: '#0E8494' },
      ]
  return (
    <svg viewBox="0 0 48 36" className={className} aria-hidden>
      {cells.map((s, i) => (
        <rect key={i} x={s.x} y={s.y} width="10" height="10" rx="1" fill={s.c} opacity="0.9" />
      ))}
    </svg>
  )
}

export function Avatar({
  name,
  hue,
  size = 'md',
}: {
  name: string
  hue: number
  size?: 'sm' | 'md' | 'lg'
}) {
  const initials = name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
  const cls = size === 'lg' ? 'h-14 w-14 text-lg' : size === 'sm' ? 'h-8 w-8 text-xs' : 'h-10 w-10 text-sm'
  return (
    <div
      className={`${cls} flex shrink-0 items-center justify-center rounded-full font-bold text-white ring-2 ring-white`}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 55% 42%), hsl(${hue + 25} 50% 32%))` }}
      aria-label={name}
      title={name}
    >
      {initials}
    </div>
  )
}
