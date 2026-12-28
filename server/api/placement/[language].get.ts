import type { PlacementQuestion } from '#shared/types'

export default defineEventHandler((event): PlacementQuestion[] => {
  const language = getRouterParam(event, 'language')
  if (!isLanguage(language)) throw createError({ statusCode: 404, message: 'Bahasa tidak ditemukan.' })
  return QUESTIONS[language].map(({ id, prompt, hint, options }) => ({ id, prompt, hint, options }))
})
