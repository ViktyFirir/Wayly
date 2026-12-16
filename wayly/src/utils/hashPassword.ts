function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export function createSalt(): string {
  return toHex(crypto.getRandomValues(new Uint8Array(16)))
}

// временно, пока нет сервера: на сервере пароль будет хешировать bcrypt
export async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(salt + password)
  const digest = await crypto.subtle.digest('SHA-256', data)

  return toHex(new Uint8Array(digest))
}