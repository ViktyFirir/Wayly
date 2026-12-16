import type { Account } from '../types'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function isAccount(value: unknown): value is Account {
  return (
    isRecord(value) &&
    typeof value.name === 'string' &&
    typeof value.email === 'string' &&
    typeof value.salt === 'string' &&
    typeof value.passwordHash === 'string'
  )
}

export function isAccountList(value: unknown): value is Account[] {
  return Array.isArray(value) && value.every(isAccount)
}