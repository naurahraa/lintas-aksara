import { z } from 'zod'

// Used by the form and by the server, so both follow the same rules.
export const registrationSchema = z.object({
  classId: z.number().int().positive(),
  name: z.string().trim().min(3, 'Tulis nama lengkapmu.').max(80, 'Nama terlalu panjang.'),
  email: z.string().trim().toLowerCase().pipe(z.email('Alamat email belum lengkap.')),
  phone: z
    .string()
    .transform((value) => value.replace(/[\s.-]/g, '').replace(/^(\+?62)/, '0'))
    .pipe(z.string().regex(/^08\d{8,11}$/, 'Tulis nomor WhatsApp yang diawali 08.')),
  goal: z.string().trim().max(300, 'Paling banyak 300 huruf.').default(''),
})

export type RegistrationInput = z.input<typeof registrationSchema>

export const STATUSES = {
  baru: 'Baru',
  dihubungi: 'Sudah dihubungi',
  diterima: 'Diterima',
  batal: 'Batal',
} as const

export type Status = keyof typeof STATUSES

export const STATUS_IDS = Object.keys(STATUSES) as Status[]
