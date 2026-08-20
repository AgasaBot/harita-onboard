import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import type { SetId } from '../content/types'
import { QUIZZES } from '../content/quizzes'
import { SETS, TOPICS } from '../content/curriculum'
import { useStore, isSetUnlocked, setModulesDone } from '../lib/store'
import { ProgressBar } from '../components/ui'
import { Rich } from '../components/BlockRenderer'

export function QuizPage() {
  const { setId } = useParams<{ setId: SetId }>()
  const nav = useNavigate()
  const { progress, saveQuizResult } = useStore()
  const quiz = setId ? QUIZZES[setId] : undefined
  const set = SETS.find(s => s.id === setId)

  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array(quiz?.questions.length ?? 0).fill(null),
  )
  const [checked, setChecked] = useState(false)

  const answeredCount = useMemo(() => answers.filter(a => a != null).length, [answers])

  if (!quiz || !set || !setId) {
    return (
      <div className="card p-10 text-center">
        <p className="mb-4 text-navy-400">Quiz not found.</p>
        <Link to="/" className="btn-primary">
          Back to my journey
        </Link>
      </div>
    )
  }

  // A checkpoint only opens once its set is unlocked and all three modules are done.
  if (!isSetUnlocked(progress, setId) || !setModulesDone(progress, setId)) {
    return <Navigate to="/" replace />
  }

  const q = quiz.questions[current]
  const chosen = answers[current]
  const isLast = current === quiz.questions.length - 1

  const choose = (i: number) => {
    if (checked) return
    setAnswers(prev => prev.map((a, idx) => (idx === current ? i : a)))
  }

  const submitAll = () => {
    const byTopic: Record<string, { correct: number; total: number }> = {}
    let correct = 0
    quiz.questions.forEach((qq, i) => {
      const t = (byTopic[qq.topic] ??= { correct: 0, total: 0 })
      t.total += 1
      if (answers[i] === qq.answer) {
        t.correct += 1
        correct += 1
      }
    })
    const score = Math.round((correct / quiz.questions.length) * 100)
    saveQuizResult({
      setId,
      answers: answers.map(a => a ?? -1),
      score,
      passed: score >= quiz.passScore,
      byTopic,
      completedAt: new Date().toISOString(),
    })
    nav(`/results/${setId}`)
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Header */}
      <div className="mb-6">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-navy-300">
          <Link to="/" className="hover:text-teal-600">
            My Journey
          </Link>
          <span aria-hidden>›</span>
          <span className="text-teal-600">{quiz.title}</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold text-navy-700">{quiz.title}</h1>
          <span className="chip bg-mint text-navy-400">
            Pass mark {quiz.passScore}% · {quiz.questions.length} questions
          </span>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <ProgressBar value={answeredCount / quiz.questions.length} label="answered" />
          <span className="shrink-0 text-xs font-bold tabular-nums text-navy-400">
            {answeredCount}/{quiz.questions.length}
          </span>
        </div>
      </div>

      {/* Question dots */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        {quiz.questions.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrent(i)
              setChecked(false)
            }}
            aria-label={`Question ${i + 1}`}
            className={`h-7 w-7 rounded-md text-[11px] font-bold transition ${
              i === current
                ? 'bg-teal text-white'
                : answers[i] != null
                  ? 'bg-teal-100 text-teal-700'
                  : 'bg-white text-navy-300 shadow-sm'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Question card */}
      <div className="card p-6 md:p-8">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
            Question {current + 1} of {quiz.questions.length}
          </span>
          <span className="chip bg-navy-50 text-navy-400">
            {TOPICS.find(t => t.id === q.topic)?.label ?? q.topic}
          </span>
        </div>
        <h2 className="mb-5 text-lg font-bold leading-relaxed text-navy-700">
          <Rich text={q.question} />
        </h2>
        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            const selected = chosen === i
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                className={`flex w-full items-start gap-3 rounded-xl border-2 p-4 text-left text-sm transition ${
                  selected
                    ? 'border-teal bg-teal-50 font-semibold text-navy-700'
                    : 'border-navy-50 bg-white text-ink/85 hover:border-teal-200'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    selected ? 'bg-teal text-white' : 'bg-mint text-navy-400'
                  }`}
                  aria-hidden
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="leading-relaxed">
                  <Rich text={opt} />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Nav */}
      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={() => setCurrent(c => Math.max(0, c - 1))}
          disabled={current === 0}
          className="btn-ghost"
        >
          ← Back
        </button>
        {!isLast ? (
          <button
            onClick={() => setCurrent(c => c + 1)}
            disabled={chosen == null}
            className="btn-primary"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={submitAll}
            disabled={answeredCount < quiz.questions.length}
            className="btn-gold"
            title={
              answeredCount < quiz.questions.length
                ? 'Answer every question before submitting'
                : undefined
            }
          >
            Submit answers ({answeredCount}/{quiz.questions.length}) ✓
          </button>
        )}
      </div>
    </div>
  )
}
