import type { Status } from '#shared/utils/registration'

// Anyone with the code can open this, so it never returns the email or phone number.
export default defineEventHandler(async (event) => {
  const code = String(getRouterParam(event, 'code')).toUpperCase()
  const db = await useDb()
  const [row] = await db.query<{ firstName: string; status: Status; classId: number; createdOn: string; createdTime: string }>(
    `select
       split_part(name, ' ', 1) as "firstName", status, class_id as "classId",
       to_char(created_at at time zone 'Asia/Jakarta', 'YYYY-MM-DD') as "createdOn",
       to_char(created_at at time zone 'Asia/Jakarta', 'HH24.MI') as "createdTime"
     from registrations where code = $1`,
    [code],
  )
  if (!row) throw createError({ statusCode: 404, message: 'Kode pendaftaran tidak ditemukan.' })

  const { classId, ...registration } = row
  const course = await findClass(classId)
  return { code, ...registration, course: course! }
})
