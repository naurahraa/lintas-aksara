import type { Level } from './languages'

// The test has four questions about Level 1 material and four about Level 2.
// Three right answers out of four means that material is already known.
export const QUESTIONS_PER_LEVEL = 4
export const PASS_MARK = 3

export interface CorrectAnswers {
  level1: number
  level2: number
}

export function recommendLevel({ level1, level2 }: CorrectAnswers): Level {
  if (level1 < PASS_MARK) return 1
  if (level2 < PASS_MARK) return 2
  return 3
}
