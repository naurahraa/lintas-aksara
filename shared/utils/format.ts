export const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

// Days are stored as numbers, 1 for Monday.
export const formatDays = (days: number[]) => days.map((day) => DAYS[day - 1]).join(' & ')

export const formatRupiah = (amount: number) => `Rp${amount.toLocaleString('id-ID')}`

// Short dates for tables, such as "27 Des".
export const formatShortDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', timeZone: 'UTC' })

// Dates from the database are plain "2027-02-01" strings, without a time zone.
export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
