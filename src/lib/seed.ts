// Demo seeding: give the employee personas a realistic head start so every
// screen (results, tailored feedback, HR dashboard) has something to show on
// first run. Computed from the real content so it always stays consistent.
import { MODULE_MAP } from '../content/modules'
import { QUIZZES } from '../content/quizzes'
import type { TopicId } from '../content/types'
import type { QuizResult, UserProgress } from './store'
import { storage } from './storage'

function allSections(moduleId: string): string[] {
  return MODULE_MAP[moduleId]?.sections.map(s => s.id) ?? []
}

/** Build a quiz result from real questions: answer everything correctly except
 *  one question in each of the given topics. */
function quizResult(setId: 'set1' | 'set2' | 'set3', missTopics: TopicId[]): QuizResult {
  const quiz = QUIZZES[setId]
  const remaining = new Set(missTopics)
  const answers: number[] = []
  const byTopic: Record<string, { correct: number; total: number }> = {}
  let correct = 0
  for (const q of quiz.questions) {
    const t = (byTopic[q.topic] ??= { correct: 0, total: 0 })
    t.total += 1
    if (remaining.has(q.topic)) {
      remaining.delete(q.topic)
      answers.push((q.answer + 1) % q.options.length)
    } else {
      answers.push(q.answer)
      t.correct += 1
      correct += 1
    }
  }
  const score = Math.round((correct / quiz.questions.length) * 100)
  return {
    setId,
    answers,
    score,
    passed: score >= quiz.passScore,
    byTopic,
    completedAt: '2026-08-18T09:30:00.000Z',
    attempt: 1,
  }
}

export function buildSeeds(): Record<string, UserProgress> {
  // Rizky: finished Set 1 (passed, with two weak topics), midway through Set 2.
  const rizky: UserProgress = {
    sectionsRead: {
      'm1-harita-story': allSections('m1-harita-story'),
      'm2-vision-values': allSections('m2-vision-values'),
      'm3-obi-island': allSections('m3-obi-island'),
      'm4-nickel-mining': allSections('m4-nickel-mining'),
      'm5-ore-to-battery': allSections('m5-ore-to-battery').slice(0, 2),
    },
    modulesDone: {
      'm1-harita-story': true,
      'm2-vision-values': true,
      'm3-obi-island': true,
      'm4-nickel-mining': true,
    },
    quiz: { set1: quizResult('set1', ['core-values', 'obi-island']) },
    attempts: { set1: 1 },
    enrolled: [],
  }

  // Nadia: just getting started.
  const nadia: UserProgress = {
    sectionsRead: {
      'm1-harita-story': allSections('m1-harita-story'),
      'm2-vision-values': allSections('m2-vision-values').slice(0, 2),
    },
    modulesDone: { 'm1-harita-story': true },
    quiz: {},
    attempts: {},
    enrolled: [],
  }

  return { rizky, nadia }
}

/** Write realistic in-progress state for the sample employee accounts.
 *  Only runs when someone explicitly loads the sample workspace. */
export function seedSampleProgress(ids: { rizky: string; nadia: string }) {
  try {
    const seeds = buildSeeds()
    const mapping: [string, UserProgress][] = [
      [ids.rizky, seeds.rizky],
      [ids.nadia, seeds.nadia],
    ]
    for (const [uid, prog] of mapping) {
      const key = `harita-onboard:progress:${uid}`
      if (!storage.get(key)) storage.set(key, JSON.stringify(prog))
    }
  } catch {
    /* storage unavailable — accounts still work, just unseeded */
  }
}
