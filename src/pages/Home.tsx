import { Link, useNavigate } from 'react-router-dom'
import { SETS } from '../content/curriculum'
import { modulesOfSet, MODULES } from '../content/modules'
import { QUIZZES } from '../content/quizzes'
import { CATALOG } from '../content/people'
import {
  useStore,
  isSetUnlocked,
  setModulesDone,
  moduleCompletion,
  setsPassed,
  avgScore,
  journeyComplete,
} from '../lib/store'
import { ProgressRing, ProgressBar, ScoreBadge, SectionTitle } from '../components/ui'
import { Mosaic } from '../components/Brand'

const SET_COLORS = {
  gold: { main: '#B07F1F', soft: '#FBF6EA', ring: '#C9A24B' },
  teal: { main: '#0B6A77', soft: '#E8F6F8', ring: '#0E8494' },
  navy: { main: '#232E66', soft: '#EEF0F9', ring: '#3D4A97' },
} as const

export function Home() {
  const { user, progress } = useStore()
  const nav = useNavigate()
  if (!user) return null

  const completion = moduleCompletion(progress)
  const passed = setsPassed(progress)
  const avg = avgScore(progress)
  const done = journeyComplete(progress)

  // Find "continue" target: first incomplete module in first unlocked set, or pending quiz.
  let continueTo: { label: string; to: string } | null = null
  for (const s of SETS) {
    if (!isSetUnlocked(progress, s.id)) break
    const mods = modulesOfSet(s.id)
    const next = mods.find(m => !progress.modulesDone[m.id])
    if (next) {
      continueTo = { label: `Continue: ${next.title}`, to: `/module/${next.id}` }
      break
    }
    if (!progress.quiz[s.id]?.passed) {
      continueTo = { label: `Take the ${s.title} checkpoint quiz`, to: `/quiz/${s.id}` }
      break
    }
  }

  const upcoming = CATALOG.filter(c => c.kind === 'event').slice(0, 3)

  return (
    <div>
      {/* Welcome hero */}
      <div className="relative mb-10 overflow-hidden rounded-3xl bg-forest p-8 text-white md:p-10">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(50% 60% at 85% 20%, rgba(14,132,148,0.5), transparent), radial-gradient(40% 50% at 10% 90%, rgba(201,162,75,0.3), transparent)',
          }}
        />
        <Mosaic className="absolute right-8 top-8 hidden h-8 w-12 md:block" />
        <div className="relative flex flex-wrap items-center gap-8">
          <ProgressRing value={completion} size={110} stroke={9} color="#C9A24B">
            <div className="text-center">
              <div className="text-2xl font-extrabold text-gold-300">{Math.round(completion * 100)}%</div>
              <div className="text-[10px] uppercase tracking-wider text-white/60">journey</div>
            </div>
          </ProgressRing>
          <div className="min-w-[220px] flex-1">
            <div className="mb-1 text-xs font-bold uppercase tracking-[0.25em] text-teal-300">
              Selamat datang · Welcome aboard
            </div>
            <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">
              {done ? 'You did it, ' : 'Halo, '}
              <span className="text-gold-300">{user.name.split(' ')[0]}!</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
              {done
                ? 'You have completed all three chapters of your pre-learning journey. Your personal development plan is ready — explore trainings, events and your skill matrix.'
                : 'This is your pre-learning journey: three chapters, nine modules, three checkpoints. Finish it to unlock your personal development plan for the ' +
                  user.roleTitle +
                  ' role.'}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {continueTo && (
                <button onClick={() => nav(continueTo!.to)} className="btn-gold">
                  {continueTo.label} →
                </button>
              )}
              {done && (
                <button onClick={() => nav('/development')} className="btn-gold">
                  Open my development plan →
                </button>
              )}
            </div>
          </div>
          <div className="flex gap-6 text-center">
            <div>
              <div className="text-3xl font-extrabold tabular-nums text-white">
                {Object.values(progress.modulesDone).filter(Boolean).length}
                <span className="text-lg text-white/40">/{MODULES.length}</span>
              </div>
              <div className="mt-1 text-xs text-white/60">modules</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold tabular-nums text-white">
                {passed}
                <span className="text-lg text-white/40">/3</span>
              </div>
              <div className="mt-1 text-xs text-white/60">sets passed</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold tabular-nums text-gold-300">{avg ?? '—'}</div>
              <div className="mt-1 text-xs text-white/60">avg score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters */}
      <SectionTitle kicker="Pre-learning journey" title="Three chapters to call Obi home" />
      <div className="mb-12 space-y-6">
        {SETS.map(set => {
          const c = SET_COLORS[set.color]
          const unlocked = isSetUnlocked(progress, set.id)
          const mods = modulesOfSet(set.id)
          const doneCount = mods.filter(m => progress.modulesDone[m.id]).length
          const quizReady = setModulesDone(progress, set.id)
          const result = progress.quiz[set.id]
          const quiz = QUIZZES[set.id]

          return (
            <div
              key={set.id}
              className={`card overflow-hidden transition ${unlocked ? '' : 'opacity-60 grayscale-[35%]'}`}
            >
              <div className="flex items-center gap-4 border-b border-navy-50 p-5" style={{ background: c.soft }}>
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold text-white"
                  style={{ background: c.main }}
                >
                  {set.order}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="text-lg font-extrabold text-navy-700">{set.title}</h3>
                    <span className="font-serif text-sm italic" style={{ color: c.main }}>
                      {set.tagline}
                    </span>
                  </div>
                  <p className="mt-0.5 hidden text-sm text-ink/60 md:block">{set.description}</p>
                </div>
                <div className="hidden w-40 shrink-0 sm:block">
                  <div className="mb-1 flex justify-between text-xs font-semibold text-navy-400">
                    <span>
                      {doneCount}/{mods.length} modules
                    </span>
                    {result && <ScoreBadge score={result.score} />}
                  </div>
                  <ProgressBar value={doneCount / Math.max(1, mods.length)} color={c.ring} />
                </div>
                {!unlocked && (
                  <span className="chip shrink-0 bg-navy-50 text-navy-400">🔒 Pass previous set</span>
                )}
              </div>

              <div className="grid gap-3 p-5 md:grid-cols-3">
                {mods.map(m => {
                  const mdone = !!progress.modulesDone[m.id]
                  const readCount = (progress.sectionsRead[m.id] ?? []).length
                  const total = m.sections.length
                  return (
                    <Link
                      key={m.id}
                      to={unlocked ? `/module/${m.id}` : '#'}
                      onClick={e => !unlocked && e.preventDefault()}
                      className={`group rounded-xl border p-4 no-underline transition ${
                        mdone
                          ? 'border-leaf-200 bg-leaf-50'
                          : 'border-navy-100 bg-white hover:border-teal hover:shadow-card'
                      }`}
                    >
                      <div className="mb-2 flex items-start justify-between">
                        <span className="text-2xl" aria-hidden>
                          {m.heroIcon}
                        </span>
                        {mdone ? (
                          <span className="chip bg-leaf-100 text-leaf-600">✓ Done</span>
                        ) : (
                          <span className="chip bg-mint text-navy-400">⏱ {m.minutes} min</span>
                        )}
                      </div>
                      <div className="font-bold leading-snug text-navy-700 group-hover:text-teal-700">
                        {m.title}
                      </div>
                      <div className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink/60">{m.subtitle}</div>
                      {!mdone && readCount > 0 && (
                        <div className="mt-3">
                          <ProgressBar value={readCount / Math.max(1, total)} color={c.ring} height={5} />
                        </div>
                      )}
                    </Link>
                  )
                })}
              </div>

              {/* Quiz row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-navy-100 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="text-xl" aria-hidden>
                    📝
                  </span>
                  <div>
                    <div className="text-sm font-bold text-navy-700">{quiz.title}</div>
                    <div className="text-xs text-ink/50">
                      {quiz.questions.length} questions · pass at {quiz.passScore}% ·{' '}
                      {progress.attempts[set.id]
                        ? `${progress.attempts[set.id]} attempt${(progress.attempts[set.id] ?? 0) > 1 ? 's' : ''}`
                        : 'not attempted yet'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {result?.passed && (
                    <span className="chip bg-leaf-100 text-leaf-600">✓ Passed · best {result.score}%</span>
                  )}
                  {result && !result.passed && (
                    <span className="chip bg-[#FDEEEC] text-[#9A3324]">Best {result.score}% — retake</span>
                  )}
                  {result ? (
                    <Link to={`/results/${set.id}`} className="btn-ghost !px-4 !py-2 text-sm">
                      View feedback
                    </Link>
                  ) : null}
                  <button
                    onClick={() => nav(`/quiz/${set.id}`)}
                    disabled={!unlocked || !quizReady}
                    className="btn-primary !px-4 !py-2 text-sm"
                    title={!quizReady ? 'Finish all three modules first' : undefined}
                  >
                    {result ? 'Retake quiz' : quizReady ? 'Start quiz' : 'Finish modules to unlock'}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Upcoming events teaser */}
      <SectionTitle
        kicker="While you learn"
        title="Happening at Harita"
        right={
          <Link to="/development" className="text-sm font-semibold text-teal-600 hover:underline">
            See all →
          </Link>
        }
      />
      <div className="grid gap-4 md:grid-cols-3">
        {upcoming.map(e => (
          <div key={e.id} className="card p-5">
            <div className="mb-1 text-xs font-bold uppercase tracking-widest text-gold-600">{e.when}</div>
            <div className="font-bold text-navy-700">{e.title}</div>
            <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-ink/70">{e.desc}</p>
            <div className="mt-3 text-xs text-navy-300">📍 {e.where}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
