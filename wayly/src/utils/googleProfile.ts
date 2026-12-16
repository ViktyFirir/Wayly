import type { Session } from '../types'

type GooglePayload = {
  email: string
  name?: string
}

function decodeBase64Url(part: string): string {
  const base64 = part.replace(/-/g, '+').replace(/_/g, '/')
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0))

  return new TextDecoder().decode(bytes)
}

function isGooglePayload(value: unknown): value is GooglePayload {
  return (
    typeof value === 'object' &&
    value !== null &&
    'email' in value &&
    typeof value.email === 'string' &&
    'email_verified' in value &&
    value.email_verified === true &&
    (!('name' in value) || typeof value.name === 'string')
  )
}

// подпись токена здесь не проверяется: это сделает сервер, когда появится API
export function parseGoogleCredential(credential: string): Session | null {
  const parts = credential.split('.')

  if (parts.length !== 3) return null

  try {
    const payload: unknown = JSON.parse(decodeBase64Url(parts[1]))

    if (!isGooglePayload(payload)) return null

    return {
      email: payload.email.toLowerCase(),
      name: payload.name ?? payload.email,
    }
  } catch {
    // токен не base64 или не JSON
    return null
  }
}