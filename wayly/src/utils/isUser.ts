import type { User } from '../types'

export function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'email' in value &&
    typeof value.email === 'string'
  )
}

export function isUserOrNull(value: unknown): value is User | null {
  return value === null || isUser(value)
}