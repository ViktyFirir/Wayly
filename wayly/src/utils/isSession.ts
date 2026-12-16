import type { Session } from '../types'

export function isSession(value: unknown): value is Session {
  return (
    typeof value === 'object' &&
    value !== null &&
    'email' in value &&
    typeof value.email === 'string'
  )
}

export function isSessionOrNull(value: unknown): value is Session | null {
  return value === null || isSession(value)
}