import { z } from 'zod'

// { answers: { en1: "is", en2: null } }, where null means "I don't know yet".
const bodySchema = z.object({ answers: z.record(z.string(), z.string().nullable()) })

export default defineEventHandler(async (event) => {
  const language = getRouterParam(event, 'language')
  if (!isLanguage(language)) throw createError({ statusCode: 404, message: 'Bahasa tidak ditemukan.' })

  const body = await readValidatedBody(event, bodySchema.safeParse)
  if (!body.success) throw createError({ statusCode: 422, message: 'Jawaban tidak terbaca. Coba lagi.' })

  const questions = QUESTIONS[language]
  const correct = questions.filter((question) => body.data.answers[question.id] === question.answer)
  const level = recommendLevel({
    level1: correct.filter((question) => question.level === 1).length,
    level2: correct.filter((question) => question.level === 2).length,
  })

  const db = await useDb()
  const [saved] = await db.query<{ id: string }>(
    'insert into placement_results (language, level, score, total) values ($1, $2, $3, $4) returning id',
    [language, level, correct.length, questions.length],
  )

  await setUserSession(event, { secure: { placements: { [language]: saved!.id } } })
  return { id: saved!.id }
})
