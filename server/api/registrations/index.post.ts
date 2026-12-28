import { z } from 'zod'

export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, registrationSchema.safeParse)
  if (!body.success) {
    throw createError({
      statusCode: 422,
      message: 'Ada data yang belum benar.',
      data: z.flattenError(body.error).fieldErrors,
    })
  }

  const { classId, name, email, phone, goal } = body.data
  const session = await getUserSession(event)
  const code = createCode()
  const db = await useDb()

  await db.transaction(async (query) => {
    // "for update" makes a second registration for this class wait here, so two
    // people can never take the last seat at the same time.
    const [course] = await query<{ language: string; seats: number }>(
      'select language, capacity - reserved_seats as seats from classes where id = $1 for update',
      [classId],
    )
    if (!course) throw createError({ statusCode: 404, message: 'Kelas tidak ditemukan.' })

    const active = await query<{ email: string }>(`select email from registrations where class_id = $1 and status <> 'batal'`, [classId])
    if (active.some((row) => row.email === email)) {
      throw createError({
        statusCode: 409,
        message: 'Email ini sudah terdaftar di kelas ini.',
        data: { email: ['Email ini sudah terdaftar di kelas ini.'] },
      })
    }
    if (active.length >= course.seats) {
      throw createError({ statusCode: 409, message: 'Kelas ini baru saja penuh. Coba pilih jadwal lain.' })
    }

    await query(
      `insert into registrations (code, class_id, placement_id, name, email, phone, goal)
       values ($1, $2, $3, $4, $5, $6, $7)`,
      [code, classId, session.secure?.placements?.[course.language] ?? null, name, email, phone, goal],
    )
  })

  // Arrays are added to the ones already in the session.
  await setUserSession(event, { secure: { codes: [code] } })
  setResponseStatus(event, 201)
  return { code }
})
