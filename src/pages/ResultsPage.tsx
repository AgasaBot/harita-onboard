import { Link, useNavigate, useParams } from 'react-router-dom'
import type { SetId, TopicId } from '../content/types'
import { QUIZZES } from '../content/quizzes'
import { SETS, TOPICS } from '../content/curriculum'
import { MODULE_MAP } from '../content/modules'
import { useStore, journeyComplete } from '../lib/store'
import { ProgressRing } from '../components/ui'
import { Rich } from '../components/BlockRenderer'

function topicInfo(id: string) {
  return TOPICS.find(t => t.id === (id as TopicId))
}

export function ResultsPage() {
  const { setId } = useParams<{ setId: SetId }>()
  const nav = useNavigate()
  const { progress } = useStore()
  const quiz = setId ? QUIZZES[setId] : undefined
  const set = SETS.find(s => s.id === setId)
  const result = setId ? progress.quiz[setId] : undefined

  if (!quiz || !set || !setId || !result) {
    return (
      <div className="card p-10 text-center">
        <p className="mb-4 text-navy-400">No quiz result yet for this set.</p>
        <Link to="/" className="btn-primary">
          Back to my journey
        </Link>
      </div>
    )
  }

  const topics = Object.entries(result.byTopic).map(([topic, t]) => ({
    topic,
    label: topicInfo(topic)?.label ?? topic,
    moduleId: topicInfo(topic)?.moduleId,
    pct: t.total ? t.correct / t.total : 0,
    ...t,
  }))
  topics.sort((a, b) => a.pct - b.pct)
  const weak = topics.filter(t => t.pct < 0.7)
  const solid = topics.filter(t => t.pct >= 0.7 && t.pct < 0.9)
  const strong = topics.filter(t => t.pct >= 0.9)

  const nextSet = SETS.find(s => s.order === set.order + 1)
  const allDone = journeyComplete(progress)

  const headline = result.passed
    ? result.score >= 93
      ? 'Luar biasa! Outstanding work.'
      : 'Selamat! You passed.'
    : 'Not yet — but you are close.'

  const sub = result.passed
    ? result.score >= 93
      ? 'You clearly did the reading. This is the kind of preparation that makes a great Anak Tambang.'
      : 'Solid understanding overall. Review the topics below to turn good into great.'
    : `You need ${quiz.passScore}% to pass this checkpoint. Review the tailored material below, then retake the quiz — your best score is kept.`

  return (
    <div className="mx-auto max-w-4xl">
      {/* Score hero */}
      <div className="card relative mb-8 overflow-hidden p-8 md:p-10">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
          style={{
            background: result.passed
              ? 'linear-gradient(90deg,#2FAC66,#0E8494)'
              : 'linear-gradient(90deg,#C9A24B,#B4532A)',
          }}
        />
        <div className="flex flex-wrap items-center gap-8">
          <ProgressRing
            value={result.score / 100}
            size={140}
            stroke={11}
            color={result.passed ? '#268A52' : '#B4532A'}
          >
            <div className="text-center">
              <div
                className="text-4xl font-extrabold tabular-nums"
                style={{ color: result.passed ? '#1D683E' : '#9A3324' }}
              >
                {result.score}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-navy-300">
                score
              </div>
            </div>
          </ProgressRing>
          <div className="min-w-[240px] flex-1">
            <div className="mb-1 text-xs font-bold uppercase tracking-[0.25em] text-teal-600">
              {quiz.title}
            </div>
            <h1 className="text-3xl font-extrabold text-navy-700">{headline}</h1>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/70">{sub}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="chip bg-mint text-navy-500">
                {(progress.attempts[setId] ?? result.attempt) > 1
                  ? `Best of ${progress.attempts[setId]} attempts (attempt ${result.attempt})`
                  : 'Attempt 1'}
                {' · '}best score kept
              </span>
              <span className={`chip ${result.passed ? 'bg-leaf-100 text-leaf-600' : 'bg-[#FDEEEC] text-[#9A3324]'}`}>
                {result.passed ? `✓ Passed (≥${quiz.passScore}%)` : `Below pass mark ${quiz.passScore}%`}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {!result.passed && (
              <button onClick={() => nav(`/quiz/${setId}`)} className="btn-gold">
                Retake quiz ↻
              </button>
            )}
            {result.passed && nextSet && (
              <button onClick={() => nav('/')} className="btn-primary">
                Continue to Set {nextSet.order}: {nextSet.title} →
              </button>
            )}
            {result.passed && !nextSet && allDone && (
              <button onClick={() => nav('/development')} className="btn-gold">
                🎉 Open my development plan →
              </button>
            )}
            <button onClick={() => nav('/')} className="btn-ghost">
              Back to journey
            </button>
          </div>
        </div>
      </div>

      {/* Topic breakdown */}
      <div className="mb-8 grid gap-6 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <h2 className="mb-1 text-lg font-extrabold text-navy-700">How you did, topic by topic</h2>
          <p className="mb-5 text-xs text-ink/50">
            Correct answers per topic in this checkpoint. Topics below 70% get tailored review material.
          </p>
          <div className="space-y-4">
            {topics.map(t => {
              const color = t.pct >= 0.9 ? '#268A52' : t.pct >= 0.7 ? '#0A93A6' : '#B4532A'
              return (
                <div key={t.topic}>
                  <div className="mb-1 flex items-baseline justify-between gap-3">
                    <span className="text-sm font-semibold text-navy-700">{t.label}</span>
                    <span className="text-xs font-bold tabular-nums" style={{ color }}>
                      {t.correct}/{t.total}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-mint">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${Math.max(4, t.pct * 100)}%`, background: color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-5 flex flex-wrap gap-4 border-t border-navy-50 pt-4 text-[11px] font-semibold">
            <span className="flex items-center gap-1.5 text-[#1D683E]">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#268A52]" aria-hidden /> Mastered (≥90%)
            </span>
            <span className="flex items-center gap-1.5 text-[#0B6A77]">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#0A93A6]" aria-hidden /> Solid (70–89%)
            </span>
            <span className="flex items-center gap-1.5 text-[#9A3324]">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#B4532A]" aria-hidden /> Needs review (&lt;70%)
            </span>
          </div>
        </div>

        {/* Personalized feedback */}
        <div className="card flex flex-col gap-4 p-6 lg:col-span-2">
          <h2 className="text-lg font-extrabold text-navy-700">Your coach says</h2>
          {strong.length > 0 && (
            <div className="rounded-xl bg-leaf-50 p-4">
              <div className="mb-1 text-xs font-bold uppercase tracking-widest text-leaf-600">
                💪 Strengths
              </div>
              <p className="text-sm leading-relaxed text-ink/80">
                You mastered <strong>{strong.map(t => t.label).join(', ')}</strong>
                {strong.length > 1 ? ' — these are' : ' — this is'} a real asset in your first weeks on
                site.
              </p>
            </div>
          )}
          {solid.length > 0 && (
            <div className="rounded-xl bg-teal-50 p-4">
              <div className="mb-1 text-xs font-bold uppercase tracking-widest text-teal-600">
                👍 Solid ground
              </div>
              <p className="text-sm leading-relaxed text-ink/80">
                {solid.map(t => t.label).join(', ')} — good understanding; a quick skim of the key
                takeaways will lock {solid.length > 1 ? 'them' : 'it'} in.
              </p>
            </div>
          )}
          {weak.length > 0 ? (
            <div className="rounded-xl bg-[#FDF0EA] p-4">
              <div className="mb-1 text-xs font-bold uppercase tracking-widest text-[#B4532A]">
                🎯 Focus next
              </div>
              <p className="text-sm leading-relaxed text-ink/80">
                Spend your next session on{' '}
                <strong>{weak.map(t => t.label).join(', ')}</strong>. The tailored material below takes
                you straight to the right sections.
              </p>
            </div>
          ) : (
            <div className="rounded-xl bg-gold-50 p-4">
              <div className="mb-1 text-xs font-bold uppercase tracking-widest text-gold-700">
                ⭐ No weak spots
              </div>
              <p className="text-sm leading-relaxed text-ink/80">
                Nothing below 70% — excellent. Consider the stretch material in your development plan.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Tailored review material */}
      {weak.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-1 text-lg font-extrabold text-navy-700">Tailored for you: review material</h2>
          <p className="mb-4 text-xs text-ink/50">
            Built from the topics you missed — shortest path back to mastery.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {weak.map(t => {
              const mod = t.moduleId ? MODULE_MAP[t.moduleId] : undefined
              if (!mod) return null
              return (
                <Link
                  key={t.topic}
                  to={`/module/${mod.id}`}
                  className="group card flex items-center gap-4 p-5 no-underline transition hover:shadow-lift"
                >
                  <span className="text-3xl" aria-hidden>
                    {mod.heroIcon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#B4532A]">
                      Review · {t.label}
                    </div>
                    <div className="font-bold text-navy-700 group-hover:text-teal-700">{mod.title}</div>
                    <div className="mt-0.5 text-xs text-ink/55">
                      ~{Math.max(4, Math.round(mod.minutes / 2))} min focused re-read · {t.correct}/{t.total}{' '}
                      on this topic
                    </div>
                  </div>
                  <span className="text-teal-500 transition group-hover:translate-x-1">→</span>
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Answer review */}
      <details className="card group p-6">
        <summary className="cursor-pointer select-none text-lg font-extrabold text-navy-700 marker:text-teal">
          Review all {quiz.questions.length} answers
          {(progress.attempts[setId] ?? 1) > 1 ? ' (your best attempt)' : ''}
        </summary>
        <div className="mt-5 space-y-5">
          {quiz.questions.map((q, i) => {
            const given = result.answers[i]
            const correct = given === q.answer
            return (
              <div
                key={q.id}
                className={`rounded-xl border-l-4 p-4 ${correct ? 'border-leaf-400 bg-leaf-50/60' : 'border-[#B4532A] bg-[#FDF0EA]/60'}`}
              >
                <div className="mb-1.5 flex items-start justify-between gap-3">
                  <div className="text-sm font-bold text-navy-700">
                    {i + 1}. <Rich text={q.question} />
                  </div>
                  <span className={`chip shrink-0 ${correct ? 'bg-leaf-100 text-leaf-600' : 'bg-[#FDEEEC] text-[#9A3324]'}`}>
                    {correct ? '✓ Correct' : '✗ Missed'}
                  </span>
                </div>
                {!correct && (
                  <div className="mb-1 text-xs text-ink/70">
                    Your answer:{' '}
                    <span className="font-semibold text-[#9A3324]">
                      {given >= 0 ? <Rich text={q.options[given]} /> : '—'}
                    </span>
                  </div>
                )}
                <div className="mb-1.5 text-xs text-ink/70">
                  Correct answer:{' '}
                  <span className="font-semibold text-leaf-600">
                    <Rich text={q.options[q.answer]} />
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink/60">
                  <Rich text={q.explanation} />
                </p>
              </div>
            )
          })}
        </div>
      </details>
    </div>
  )
}
