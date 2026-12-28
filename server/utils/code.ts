import { randomInt } from 'node:crypto'

// Without 0/O and 1/I/L, because people read this code out loud.
const LETTERS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'

export const createCode = () => `LA-${Array.from({ length: 6 }, () => LETTERS[randomInt(LETTERS.length)]).join('')}`
