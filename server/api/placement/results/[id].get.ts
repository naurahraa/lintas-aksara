import { z } from 'zod'
import type { PlacementResult } from '#shared/types'

export default defineEventHandler(async (event) => {
  const id = z.uuid().safeParse(getRouterParam(event, 'id'))
  const db = await useDb()
  const [result] = id.success
    ? await db.query<PlacementResult>('select id, language, level, score, total from placement_results where id = $1', [id.data])
    : []
  if (!result) throw createError({ statusCode: 404, message: 'Hasil tes tidak ditemukan.' })
  return result
})
