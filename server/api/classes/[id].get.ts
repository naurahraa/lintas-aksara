export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const found = Number.isInteger(id) ? await findClass(id) : undefined
  if (!found) throw createError({ statusCode: 404, message: 'Kelas tidak ditemukan.' })
  return found
})
