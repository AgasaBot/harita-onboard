import type { Block, RichText } from '../content/types'
import { Fragment, useState } from 'react'
import { FIGURES } from './figures'

/** Render **bold** spans inside plain text. */
export function Rich({ text }: { text: RichText }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-navy-700">
            {p}
          </strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

const CALLOUT_STYLES = {
  info: { border: '#0E8494', bg: '#E8F6F8', icon: 'ℹ️', label: 'Good to know' },
  tip: { border: '#268A52', bg: '#EAF7F0', icon: '💡', label: 'Tip' },
  didyouknow: { border: '#C9A24B', bg: '#FBF6EA', icon: '✨', label: 'Did you know?' },
  important: { border: '#B4532A', bg: '#FDF0EA', icon: '⚠️', label: 'Important' },
  story: { border: '#3D4A97', bg: '#EEF0F9', icon: '📖', label: 'Story from Obi' },
} as const

function FlipCards({ items }: { items: { front: string; frontSub?: string; back: RichText }[] }) {
  const [flipped, setFlipped] = useState<Set<number>>(new Set())
  const toggle = (i: number) =>
    setFlipped(prev => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  return (
    <div className="mb-5">
      <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-teal-600">
        Tap a card to flip it
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c, i) => {
          const on = flipped.has(i)
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              aria-pressed={on}
              className="relative min-h-[120px] rounded-xl text-left transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-teal-300"
              style={{ perspective: '800px' }}
            >
              <div
                className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
                style={{ transform: on ? 'rotateY(180deg)' : 'none', minHeight: 120 }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-navy-700 p-4 text-center [backface-visibility:hidden]">
                  <div className="font-bold text-white">{c.front}</div>
                  {c.frontSub && <div className="mt-1 text-xs text-navy-100">{c.frontSub}</div>}
                  <div className="mt-2 text-[10px] uppercase tracking-widest text-gold-300">flip ↻</div>
                </div>
                <div
                  className="absolute inset-0 overflow-y-auto rounded-xl border-2 border-teal bg-teal-50 p-3.5 [backface-visibility:hidden]"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <p className="text-xs leading-relaxed text-ink/85">
                    <Rich text={c.back} />
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function CheckBlock({
  block,
}: {
  block: Extract<Block, { kind: 'check' }>
}) {
  const [picked, setPicked] = useState<number | null>(null)
  const done = picked != null
  const right = picked === block.answer
  return (
    <div className="mb-5 rounded-2xl border-2 border-navy-100 bg-white p-5">
      <div className="mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gold-600">
        <span aria-hidden>⚡</span> Quick check <span className="font-medium normal-case tracking-normal text-navy-300">· practice only, not graded</span>
      </div>
      <p className="mb-3 font-semibold leading-relaxed text-navy-700">
        <Rich text={block.question} />
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {block.options.map((opt, i) => {
          const isAnswer = i === block.answer
          const isPicked = picked === i
          const cls = !done
            ? 'border-navy-100 bg-white hover:border-teal-300'
            : isAnswer
              ? 'border-leaf-400 bg-leaf-50'
              : isPicked
                ? 'border-[#B4532A] bg-[#FDF0EA]'
                : 'border-navy-50 bg-white opacity-60'
          return (
            <button
              key={i}
              disabled={done}
              onClick={() => setPicked(i)}
              className={`rounded-lg border-2 p-3 text-left text-sm leading-relaxed transition ${cls}`}
            >
              {done && isAnswer && <span className="mr-1.5 font-bold text-leaf-500">✓</span>}
              {done && isPicked && !isAnswer && <span className="mr-1.5 font-bold text-[#B4532A]">✗</span>}
              <Rich text={opt} />
            </button>
          )
        })}
      </div>
      {done && (
        <div
          className={`mt-3 rounded-lg p-3 text-sm leading-relaxed ${right ? 'bg-leaf-50 text-leaf-600' : 'bg-[#FDF0EA] text-[#7A2E1D]'}`}
        >
          <span className="font-bold">{right ? 'Benar! ' : 'Not quite. '}</span>
          <Rich text={right ? block.correct : block.incorrect} />
        </div>
      )}
    </div>
  )
}

function Accordion({ items }: { items: { q: string; a: RichText }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="mb-5 overflow-hidden rounded-xl border border-navy-100 bg-white">
      {items.map((it, i) => {
        const on = open === i
        return (
          <div key={i} className={i > 0 ? 'border-t border-navy-50' : ''}>
            <button
              onClick={() => setOpen(on ? null : i)}
              aria-expanded={on}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-mint"
            >
              <span className={`text-sm font-semibold ${on ? 'text-teal-700' : 'text-navy-700'}`}>{it.q}</span>
              <span className={`shrink-0 text-teal transition-transform ${on ? 'rotate-45' : ''}`} aria-hidden>
                +
              </span>
            </button>
            {on && (
              <p className="px-4 pb-4 text-sm leading-relaxed text-ink/80">
                <Rich text={it.a} />
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'figure': {
      const fig = FIGURES[block.figure]
      if (!fig) return null
      return (
        <figure className="mb-6">
          <div className="overflow-hidden rounded-2xl shadow-card">{fig.el()}</div>
          <figcaption className="mt-2 flex items-baseline gap-2 px-1 text-xs text-ink/60">
            <span className="font-bold uppercase tracking-widest text-teal-600">{fig.title}</span>
            {block.caption && (
              <span>
                <Rich text={block.caption} />
              </span>
            )}
          </figcaption>
        </figure>
      )
    }

    case 'flipcards':
      return <FlipCards items={block.items} />

    case 'check':
      return <CheckBlock block={block} />

    case 'steps':
      return (
        <ol className="relative mb-6 space-y-0 border-l-2 border-teal-200 pl-0">
          {block.items.map((s, i) => (
            <li key={i} className="relative flex gap-4 pb-5 pl-7 last:pb-1">
              <span
                className="absolute -left-[15px] top-0 flex h-7 w-7 items-center justify-center rounded-full bg-teal text-xs font-bold text-white ring-4 ring-white"
                aria-hidden
              >
                {s.icon ?? i + 1}
              </span>
              <div>
                <div className="font-bold leading-7 text-navy-700">{s.title}</div>
                <p className="mt-0.5 text-sm leading-relaxed text-ink/80">
                  <Rich text={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      )

    case 'accordion':
      return <Accordion items={block.items} />
    case 'p':
      return (
        <p className="mb-4 leading-relaxed text-ink/90">
          <Rich text={block.text} />
        </p>
      )

    case 'h3':
      return <h3 className="mb-3 mt-6 text-lg font-bold text-navy-700">{block.text}</h3>

    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag className={`mb-4 space-y-2 pl-5 ${block.ordered ? 'list-decimal' : 'list-none'}`}>
          {block.items.map((it, i) => (
            <li key={i} className="relative leading-relaxed text-ink/90">
              {!block.ordered && (
                <span className="absolute -left-5 top-2 h-2 w-2 rounded-sm bg-teal" aria-hidden />
              )}
              <Rich text={it} />
            </li>
          ))}
        </Tag>
      )
    }

    case 'callout': {
      const s = CALLOUT_STYLES[block.variant]
      return (
        <div
          className="mb-5 rounded-xl border-l-4 p-4"
          style={{ background: s.bg, borderColor: s.border }}
        >
          <div className="mb-1 flex items-center gap-2 text-sm font-bold" style={{ color: s.border }}>
            <span aria-hidden>{s.icon}</span>
            {block.title ?? s.label}
          </div>
          <p className="text-sm leading-relaxed text-ink/85">
            <Rich text={block.text} />
          </p>
        </div>
      )
    }

    case 'quote':
      return (
        <figure className="mb-5 rounded-xl bg-navy-700 p-5 text-white">
          <div aria-hidden className="mb-1 font-serif text-4xl leading-none text-gold-300">
            “
          </div>
          <blockquote className="mb-3 font-serif text-lg italic leading-relaxed">
            <Rich text={block.text} />
          </blockquote>
          {block.by && (
            <figcaption className="text-sm text-navy-100">
              <span className="font-semibold text-gold-200">{block.by}</span>
              {block.role && <span className="text-navy-200"> — {block.role}</span>}
            </figcaption>
          )}
        </figure>
      )

    case 'stats':
      return (
        <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((s, i) => (
            <div key={i} className="rounded-xl border border-teal-100 bg-white p-4">
              <div className="text-2xl font-extrabold tabular-nums text-teal-600">{s.value}</div>
              <div className="mt-0.5 text-sm font-semibold text-navy-700">{s.label}</div>
              {s.sub && <div className="mt-0.5 text-xs text-ink/60">{s.sub}</div>}
            </div>
          ))}
        </div>
      )

    case 'timeline':
      return (
        <ol className="relative mb-6 space-y-5 border-l-2 border-gold-200 pl-6">
          {block.items.map((t, i) => (
            <li key={i} className="relative">
              <span
                className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white bg-gold-400"
                aria-hidden
              />
              <div className="text-xs font-bold uppercase tracking-widest text-gold-600">{t.year}</div>
              <div className="font-semibold text-navy-700">{t.title}</div>
              <p className="mt-0.5 text-sm leading-relaxed text-ink/80">
                <Rich text={t.text} />
              </p>
            </li>
          ))}
        </ol>
      )

    case 'keyterms':
      return (
        <div className="mb-5 overflow-hidden rounded-xl border border-navy-100">
          <div className="bg-navy-700 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-200">
            Key terms
          </div>
          <dl className="divide-y divide-navy-50 bg-white">
            {block.items.map((k, i) => (
              <div key={i} className="grid gap-1 px-4 py-3 sm:grid-cols-[180px_1fr] sm:gap-4">
                <dt className="text-sm font-bold text-teal-600">{k.term}</dt>
                <dd className="text-sm leading-relaxed text-ink/85">
                  <Rich text={k.def} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )

    case 'table':
      return (
        <div className="mb-5 overflow-x-auto rounded-xl border border-navy-100">
          <table className="w-full min-w-[480px] bg-white text-sm">
            <thead>
              <tr className="bg-mint text-left">
                {block.headers.map((h, i) => (
                  <th key={i} className="px-4 py-2.5 font-bold text-navy-700">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-50">
              {block.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-2.5 align-top leading-relaxed text-ink/85">
                      <Rich text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'cards':
      return (
        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          {block.items.map((c, i) => (
            <div key={i} className="rounded-xl border border-navy-100 bg-white p-4">
              <div className="mb-1 flex items-center gap-2">
                {c.icon && (
                  <span className="text-xl" aria-hidden>
                    {c.icon}
                  </span>
                )}
                <div className="font-bold text-navy-700">{c.title}</div>
              </div>
              <p className="text-sm leading-relaxed text-ink/80">
                <Rich text={c.text} />
              </p>
            </div>
          ))}
        </div>
      )

    case 'video':
      return (
        <a
          href={block.url}
          target="_blank"
          rel="noreferrer"
          className="group mb-5 flex items-center gap-4 rounded-xl border border-navy-100 bg-gradient-to-r from-navy-800 to-navy-600 p-4 no-underline transition hover:shadow-lift"
        >
          <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-white/10">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF0000] text-white transition group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          <div className="min-w-0">
            <div className="truncate font-semibold text-white">{block.title}</div>
            <div className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-navy-100">
              <Rich text={block.desc} />
            </div>
            <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-gold-300">
              {block.source ?? 'Video'}
              {block.duration ? ` · ${block.duration}` : ''} · opens YouTube ↗
            </div>
          </div>
        </a>
      )

    default:
      return null
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </>
  )
}
