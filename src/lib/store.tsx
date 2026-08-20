import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { SetId, TopicId } from '../content/types'
import { SET_MODULES, SETS } from '../content/curriculum'
import { storage } from './storage'
import { getUser, verifyLogin, type User } from './users'

// ---------------------------------------------------------------------------
// Progress model, persisted per persona in localStorage.
// ---------------------------------------------------------------------------

export interface QuizResult {
  setId: SetId
  answers: number[]
  score: number // percent
  passed: boolean
  byTopic: Record<string, { correct: number; total: number }>
  completedAt: string
  attempt: number
}

export interface UserProgress {
  /** moduleId -> set of section ids read */
  sectionsRead: Record<string, string[]>
  /** moduleId -> completed flag */
  modulesDone: Record<string, boolean>
  /** setId -> best quiz result */
  quiz: Partial<Record<SetId, QuizResult>>
  /** setId -> all attempts count */
  attempts: Partial<Record<SetId, number>>
  /** catalog item ids the user enrolled in */
  enrolled: string[]
}

const EMPTY: UserProgress = {
  sectionsRead: {},
  modulesDone: {},
  quiz: {},
  attempts: {},
  enrolled: [],
}

const LS_SESSION = 'harita-onboard:session'
const lsProgress = (pid: string) => `harita-onboard:progress:${pid}`

function loadProgress(pid: string): UserProgress {
  try {
    const raw = storage.get(lsProgress(pid))
    if (raw) return { ...EMPTY, ...(JSON.parse(raw) as UserProgress) }
  } catch {
    /* corrupted state falls back to empty */
  }
  return { ...EMPTY }
}

export function peekProgress(pid: string): UserProgress {
  return loadProgress(pid)
}

interface Store {
  user: User | null
  progress: UserProgress
  /** Verify credentials; on success the session starts. Returns an error message otherwise. */
  login: (username: string, password: string) => Promise<string | null>
  /** Re-read the current user from the users store (after password change etc.). */
  refreshUser: () => void
  logout: () => void
  markSectionRead: (moduleId: string, sectionId: string) => void
  completeModule: (moduleId: string) => void
  saveQuizResult: (r: Omit<QuizResult, 'attempt'>) => void
  toggleEnroll: (itemId: string) => void
  resetProgress: () => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const uid = storage.get(LS_SESSION)
    return uid ? getUser(uid) : null
  })
  const [progress, setProgress] = useState<UserProgress>(() =>
    user ? loadProgress(user.id) : { ...EMPTY },
  )

  useEffect(() => {
    if (user) storage.set(lsProgress(user.id), JSON.stringify(progress))
  }, [user, progress])

  const api = useMemo<Store>(
    () => ({
      user,
      progress,
      login: async (username, password) => {
        const res = await verifyLogin(username, password)
        if ('error' in res) return res.error
        storage.set(LS_SESSION, res.id)
        setUser(res)
        setProgress(loadProgress(res.id))
        return null
      },
      refreshUser: () => {
        setUser(prev => (prev ? getUser(prev.id) : null))
      },
      logout: () => {
        storage.remove(LS_SESSION)
        setUser(null)
        setProgress({ ...EMPTY })
      },
      markSectionRead: (moduleId, sectionId) =>
        setProgress(prev => {
          const read = new Set(prev.sectionsRead[moduleId] ?? [])
          if (read.has(sectionId)) return prev
          read.add(sectionId)
          return {
            ...prev,
            sectionsRead: { ...prev.sectionsRead, [moduleId]: [...read] },
          }
        }),
      completeModule: moduleId =>
        setProgress(prev =>
          prev.modulesDone[moduleId]
            ? prev
            : { ...prev, modulesDone: { ...prev.modulesDone, [moduleId]: true } },
        ),
      saveQuizResult: r =>
        setProgress(prev => {
          const attempt = (prev.attempts[r.setId] ?? 0) + 1
          const best = prev.quiz[r.setId]
          const keep = best && best.score > r.score ? best : { ...r, attempt }
          return {
            ...prev,
            attempts: { ...prev.attempts, [r.setId]: attempt },
            quiz: { ...prev.quiz, [r.setId]: keep },
          }
        }),
      toggleEnroll: itemId =>
        setProgress(prev => ({
          ...prev,
          enrolled: prev.enrolled.includes(itemId)
            ? prev.enrolled.filter(i => i !== itemId)
            : [...prev.enrolled, itemId],
        })),
      resetProgress: () => setProgress({ ...EMPTY }),
    }),
    [user, progress],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useStore(): Store {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside provider')
  return s
}

// ---------------------------------------------------------------------------
// Derived helpers
// ---------------------------------------------------------------------------

export function moduleCompletion(p: UserProgress): number {
  const done = Object.values(p.modulesDone).filter(Boolean).length
  return done / 9
}

export function setModulesDone(p: UserProgress, setId: SetId): boolean {
  return (SET_MODULES[setId] ?? []).every(m => p.modulesDone[m])
}

/** A set is unlocked when the previous set's quiz is passed (set1 always open). */
export function isSetUnlocked(p: UserProgress, setId: SetId): boolean {
  const idx = SETS.findIndex(s => s.id === setId)
  if (idx <= 0) return true
  const prev = SETS[idx - 1].id
  return !!p.quiz[prev]?.passed
}

export function setsPassed(p: UserProgress): number {
  return SETS.filter(s => p.quiz[s.id]?.passed).length
}

export function avgScore(p: UserProgress): number | null {
  const scores = SETS.map(s => p.quiz[s.id]?.score).filter((x): x is number => x != null)
  if (!scores.length) return null
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
}

export function journeyComplete(p: UserProgress): boolean {
  return setsPassed(p) === 3
}

/** Weak topics (<70% correct) across all taken quizzes. */
export function weakTopics(p: UserProgress): TopicId[] {
  const out: TopicId[] = []
  for (const s of SETS) {
    const r = p.quiz[s.id]
    if (!r) continue
    for (const [topic, t] of Object.entries(r.byTopic)) {
      if (t.total > 0 && t.correct / t.total < 0.7) out.push(topic as TopicId)
    }
  }
  return out
}

export function strongTopics(p: UserProgress): TopicId[] {
  const out: TopicId[] = []
  for (const s of SETS) {
    const r = p.quiz[s.id]
    if (!r) continue
    for (const [topic, t] of Object.entries(r.byTopic)) {
      if (t.total > 0 && t.correct / t.total >= 0.9) out.push(topic as TopicId)
    }
  }
  return out
}
