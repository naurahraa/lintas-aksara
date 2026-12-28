import { createHash, timingSafeEqual } from 'node:crypto'
import { z } from 'zod'

const bodySchema = z.object({ password: z.string().min(1) })
const hash = (value: string) => createHash('sha256').update(value).digest()

export default defineEventHandler(async (event) => {
  const { staffPassword } = useRuntimeConfig(event)
  const body = await readValidatedBody(event, bodySchema.safeParse)

  // Compares in constant time, so the response time says nothing about the password.
  const isRight = body.success && staffPassword !== '' && timingSafeEqual(hash(body.data.password), hash(staffPassword))
  if (!isRight) {
    // Slows down anyone who tries many passwords.
    await new Promise((resolve) => setTimeout(resolve, 800))
    throw createError({ statusCode: 401, message: 'Kata sandi salah.' })
  }

  await setUserSession(event, { user: { role: 'staff' } })
  return { ok: true }
})
