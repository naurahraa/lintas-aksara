import type { Language, Level } from '../utils/languages'
import type { Status } from '../utils/registration'

export interface CourseClass {
  id: number
  language: Language
  level: Level
  teacher: string
  room: string
  days: number[]
  startTime: string
  endTime: string
  startsOn: string
  price: number
  capacity: number
  seatsLeft: number
}

export interface PlacementQuestion {
  id: string
  prompt: string
  hint?: string
  options: string[]
}

export interface PlacementResult {
  id: string
  language: Language
  level: Level
  score: number
  total: number
}

export interface StaffRegistration {
  id: number
  code: string
  name: string
  email: string
  phone: string
  goal: string
  status: Status
  createdOn: string
  createdTime: string
  language: Language
  level: Level
  days: number[]
  startTime: string
  testLevel: Level | null
  testScore: number | null
}
