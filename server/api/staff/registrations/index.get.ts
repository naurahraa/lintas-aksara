import type { StaffRegistration } from '#shared/types'
import type { Status } from '#shared/utils/registration'

export default defineEventHandler(async (event) => {
  const { user, secure } = await requireUserSession(event)
  const { bahasa, status, cari } = getQuery(event)
  const db = await useDb()
  const isStaff = user.role === 'staff'
  const ownCodes = secure?.codes ?? []

  // A guest gets the sample rows, plus registrations from their own browser.
  const registrations = await db.query<StaffRegistration>(
    `select
       r.id, r.code, r.name, r.email, r.phone, r.goal, r.status,
       to_char(r.created_at at time zone 'Asia/Jakarta', 'YYYY-MM-DD') as "createdOn",
       to_char(r.created_at at time zone 'Asia/Jakarta', 'HH24.MI') as "createdTime",
       c.language, c.level, c.days, to_char(c.start_time, 'HH24.MI') as "startTime",
       p.level as "testLevel", p.score as "testScore"
     from registrations r
     join classes c on c.id = r.class_id
     left join placement_results p on p.id = r.placement_id
     where ($1 or r.is_sample or r.code = any($2::text[]))
       and ($3::text is null or c.language = $3)
       and ($4::text is null or r.status = $4)
       and ($5::text is null or r.name ilike '%' || $5 || '%' or r.code ilike '%' || $5 || '%')
     order by r.created_at desc`,
    [
      isStaff,
      ownCodes,
      isLanguage(bahasa) ? bahasa : null,
      STATUS_IDS.includes(status as Status) ? status : null,
      typeof cari === 'string' && cari.trim() ? cari.trim() : null,
    ],
  )

  // Counted without the filters, because this number is the staff's to-do list.
  const [waiting] = await db.query<{ total: number }>(
    `select count(*)::int as total from registrations where status = 'baru' and ($1 or is_sample or code = any($2::text[]))`,
    [isStaff, ownCodes],
  )

  return { registrations, waiting: waiting!.total }
})
