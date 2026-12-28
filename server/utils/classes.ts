import type { CourseClass } from '#shared/types'

// seatsLeft is counted on every request, so it is never out of date.
const SELECT_CLASSES = `
  select
    c.id, c.language, c.level, c.teacher, c.room, c.days, c.price, c.capacity,
    to_char(c.start_time, 'HH24.MI') as "startTime",
    to_char(c.end_time, 'HH24.MI')   as "endTime",
    to_char(c.starts_on, 'YYYY-MM-DD') as "startsOn",
    greatest(0, c.capacity - c.reserved_seats - (
      select count(*) from registrations r where r.class_id = c.id and r.status <> 'batal'
    ))::int as "seatsLeft"
  from classes c`

export async function findClasses(): Promise<CourseClass[]> {
  const db = await useDb()
  return db.query<CourseClass>(`${SELECT_CLASSES} order by c.language, c.level, c.starts_on, c.start_time`)
}

export async function findClass(id: number): Promise<CourseClass | undefined> {
  const db = await useDb()
  const [row] = await db.query<CourseClass>(`${SELECT_CLASSES} where c.id = $1`, [id])
  return row
}
