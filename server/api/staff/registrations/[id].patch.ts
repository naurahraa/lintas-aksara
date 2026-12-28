import { z } from 'zod'

const bodySchema = z.object({ status: z.enum(['baru', 'dihubungi', 'diterima', 'batal']) })

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  if (user.role !== 'staff') throw createError({ statusCode: 403, message: 'Mode tamu tidak bisa mengubah data.' })

  const id = Number(getRouterParam(event, 'id'))
  const body = await readValidatedBody(event, bodySchema.safeParse)
  if (!Number.isInteger(id) || !body.success) throw createError({ statusCode: 422, message: 'Status tidak dikenal.' })

  const db = await useDb()
  return db.transaction(async (query) => {
    const [row] = await query<{ status: string; classId: number }>(
      'select status, class_id as "classId" from registrations where id = $1 for update',
      [id],
    )
    if (!row) throw createError({ statusCode: 404, message: 'Pendaftaran tidak ditemukan.' })

    // Bringing back a cancelled registration needs a free seat again.
    if (row.status === 'batal' && body.data.status !== 'batal') {
      const [course] = await query<{ seats: number }>(
        'select capacity - reserved_seats as seats from classes where id = $1 for update',
        [row.classId],
      )
      const [active] = await query<{ total: number }>(
        `select count(*)::int as total from registrations where class_id = $1 and status <> 'batal'`,
        [row.classId],
      )
      if (active!.total >= course!.seats) throw createError({ statusCode: 409, message: 'Kelasnya sudah penuh.' })
    }

    await query('update registrations set status = $1 where id = $2', [body.data.status, id])
    return { id, status: body.data.status }
  })
})
