import type { NuxtError } from '#app'

// Turns a failed API request into the error page, with the message from the API.
export const pageError = (error?: NuxtError<unknown>) =>
  createError({
    statusCode: error?.statusCode ?? 404,
    message: (error?.data as { message?: string } | undefined)?.message,
    fatal: true,
  })
