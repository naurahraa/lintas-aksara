import { describe, expect, it } from 'vitest'
import { registrationSchema } from '../shared/utils/registration'

const valid = { classId: 1, name: 'Sekar Wulandari', email: 'Sekar@Example.com', phone: '0812-3456-7890' }

describe('registrationSchema', () => {
  it('cleans up the email and phone number', () => {
    expect(registrationSchema.parse(valid)).toMatchObject({ email: 'sekar@example.com', phone: '081234567890', goal: '' })
  })

  it.each(['+62 812 3456 7890', '62812-3456-7890', '081234567890'])('reads %s as the same number', (phone) => {
    expect(registrationSchema.parse({ ...valid, phone }).phone).toBe('081234567890')
  })

  it.each([
    ['name', 'A'],
    ['email', 'sekar@'],
    ['phone', '021 555 0100'],
  ])('refuses a wrong %s', (field, value) => {
    const result = registrationSchema.safeParse({ ...valid, [field]: value })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.path).toEqual([field])
  })
})
