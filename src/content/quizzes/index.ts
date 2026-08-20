import type { Quiz, SetId } from '../types'
import { quiz as q1 } from './set1'
import { quiz as q2 } from './set2'
import { quiz as q3 } from './set3'

export const QUIZZES: Record<SetId, Quiz> = {
  set1: q1,
  set2: q2,
  set3: q3,
}
