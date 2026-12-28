// The staff page is part of the demo. A guest only sees sample data.
export default defineEventHandler(async (event) => {
  await setUserSession(event, { user: { role: 'guest' } })
  return { ok: true }
})
