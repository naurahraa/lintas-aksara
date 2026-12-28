import { describe, expect, it } from 'vitest'
import { LANGUAGE_IDS } from '../shared/utils/languages'
import { QUESTIONS_PER_LEVEL, recommendLevel } from '../shared/utils/placement'
import { QUESTIONS } from '../server/utils/questions'

describe('recommendLevel', () => {
  it('starts at Level 1 when the basics are not known yet', () => {
    expect(recommendLevel({ level1: 0, level2: 0 })).toBe(1)
    expect(recommendLevel({ level1: 2, level2: 4 })).toBe(1)
  })

  it('moves up one level for each part that is passed', () => {
    expect(recommendLevel({ level1: 3, level2: 2 })).toBe(2)
    expect(recommendLevel({ level1: 3, level2: 3 })).toBe(3)
  })
})

describe.each(LANGUAGE_IDS)('questions for %s', (language) => {
  const questions = QUESTIONS[language]

  it('has the same number of questions for both levels', () => {
    expect(questions.filter((question) => question.level === 1)).toHaveLength(QUESTIONS_PER_LEVEL)
    expect(questions.filter((question) => question.level === 2)).toHaveLength(QUESTIONS_PER_LEVEL)
  })

  it('offers each answer exactly once', () => {
    for (const question of questions) {
      expect(new Set(question.options).size).toBe(question.options.length)
      expect(question.options).toContain(question.answer)
    }
  })
})
