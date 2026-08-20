import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { MODULE_MAP, modulesOfSet } from '../content/modules'
import { SETS } from '../content/curriculum'
import { QUIZZES } from '../content/quizzes'
import { useStore, setModulesDone, isSetUnlocked } from '../lib/store'
import { Blocks } from '../components/BlockRenderer'
import { ProgressBar } from '../components/ui'

export function ModulePage() {
  const { id } = useParams<{ id: string }>()
  const nav = useNavigate()
  const { progress, markSectionRead, completeModule } = useStore()
  const mod = id ? MODULE_MAP[id] : undefined
  const [active, setActive] = useState(0)
  const topRef = useRef<HTMLDivElement>(null)

  const read = useMemo(() => new Set(progress.sectionsRead[mod?.id ?? ''] ?? []), [progress, mod])

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
    // Reading a section counts once the learner lands on it.
    if (mod && active < mod.sections.length) markSectionRead(mod.id, mod.sections[active].id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, mod?.id])

  if (!mod) {
    return (
      <div className="card p-10 text-center">
        <p className="mb-4 text-navy-400">Module not found.</p>
        <Link to="/" className="btn-primary">
          Back to my journey
        </Link>
      </div>
    )
  }

  // Deep links into locked sets go back to the journey overview.
  if (!isSetUnlocked(progress, mod.setId)) return <Navigate to="/" replace />

  const set = SETS.find(s => s.id === mod.setId)!
  const setMods = modulesOfSet(mod.setId)
  const idxInSet = setMods.findIndex(m => m.id === mod.id)
  const nextModule = setMods[idxInSet + 1]
  const section = mod.sections[active]
  const isLast = active === mod.sections.length - 1
  const allRead = mod.sections.every(s => read.has(s.id) || s.id === section.id)
  const isDone = !!progress.modulesDone[mod.id]
  const quizReady = setModulesDone(
    { ...progress, modulesDone: { ...progress.modulesDone, [mod.id]: true } },
    mod.setId,
  )

  const finish = () => {
    completeModule(mod.id)
    if (nextModule) nav(`/module/${nextModule.id}`)
    else nav('/')
  }

  return (
    <div ref={topRef} className="scroll-mt-24">
      {/* Breadcrumb + header */}
      <div className="mb-6">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-navy-300">
          <Link to="/" className="hover:text-teal-600">
            My Journey
          </Link>
          <span aria-hidden>›</span>
          <span className="text-navy-400">
            Set {set.order} · {set.title}
          </span>
          <span aria-hidden>›</span>
          <span className="text-teal-600">
            Module {mod.order} of {setMods.length}
          </span>
        </div>
        <div className="flex items-start gap-4">
          <span className="text-4xl" aria-hidden>
            {mod.heroIcon}
          </span>
          <div>
            <h1 className="text-2xl font-extrabold leading-tight text-navy-700 md:text-3xl">{mod.title}</h1>
            <p className="mt-1 text-sm text-ink/60">{mod.subtitle}</p>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <span className="chip bg-mint text-navy-400">⏱ ~{mod.minutes} min study</span>
              <span className="chip bg-mint text-navy-400">
                {mod.sections.length} sections
              </span>
              {isDone && <span className="chip bg-leaf-100 text-leaf-600">✓ Completed</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Section nav */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-4">
            <div className="mb-2 text-xs font-bold uppercase tracking-widest text-navy-300">
              In this module
            </div>
            <ol className="space-y-1">
              {mod.sections.map((s, i) => {
                const done = read.has(s.id)
                return (
                  <li key={s.id}>
                    <button
                      onClick={() => setActive(i)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition ${
                        i === active
                          ? 'bg-teal-50 font-bold text-teal-700'
                          : 'text-navy-400 hover:bg-mint'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                          done ? 'bg-leaf-400 text-white' : 'bg-navy-50 text-navy-400'
                        }`}
                      >
                        {done ? '✓' : i + 1}
                      </span>
                      <span className="leading-tight">{s.title}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
            <div className="mt-4">
              <ProgressBar
                value={mod.sections.filter(s => read.has(s.id)).length / mod.sections.length}
                height={6}
              />
            </div>
          </div>

          <div className="card mt-4 hidden p-4 lg:block">
            <div className="mb-2 text-xs font-bold uppercase tracking-widest text-navy-300">
              You will learn to
            </div>
            <ul className="space-y-2">
              {mod.objectives.map((o, i) => (
                <li key={i} className="flex gap-2 text-xs leading-relaxed text-ink/70">
                  <span className="mt-0.5 text-teal-500" aria-hidden>
                    ◆
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Content */}
        <article className="min-w-0">
          <div className="card p-6 md:p-9">
            <div className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
              Section {active + 1} of {mod.sections.length}
            </div>
            <h2 className="mb-5 text-xl font-extrabold text-navy-700 md:text-2xl">{section.title}</h2>
            <Blocks blocks={section.blocks} />

            {isLast && (
              <div className="mt-8 rounded-2xl border-2 border-gold-200 bg-gold-50 p-6">
                <div className="mb-3 flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest text-gold-700">
                  <span aria-hidden>🎯</span> Key takeaways
                </div>
                <ul className="space-y-2.5">
                  {mod.keyTakeaways.map((t, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                      <span className="mt-0.5 shrink-0 font-bold text-gold-600">{i + 1}.</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Pager */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              onClick={() => setActive(a => Math.max(0, a - 1))}
              disabled={active === 0}
              className="btn-ghost"
            >
              ← Previous
            </button>
            {!isLast ? (
              <button onClick={() => setActive(a => a + 1)} className="btn-primary">
                Next section →
              </button>
            ) : (
              <div className="flex flex-wrap justify-end gap-3">
                {allRead && quizReady && !progress.quiz[mod.setId]?.passed ? (
                  <button
                    onClick={() => {
                      completeModule(mod.id)
                      nav(`/quiz/${mod.setId}`)
                    }}
                    className="btn-gold"
                  >
                    Finish & start the {set.title} quiz 📝
                  </button>
                ) : null}
                <button onClick={finish} className="btn-primary">
                  {nextModule ? `Finish · next: ${nextModule.title} →` : 'Finish module ✓'}
                </button>
              </div>
            )}
          </div>

          {/* Quiz hint */}
          {isLast && !quizReady && (
            <p className="mt-3 text-right text-xs text-ink/50">
              The {QUIZZES[mod.setId].title} unlocks after all {setMods.length} modules in this set are
              finished.
            </p>
          )}
        </article>
      </div>
    </div>
  )
}
