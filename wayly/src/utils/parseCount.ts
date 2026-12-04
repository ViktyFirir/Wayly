const INTEGER = /^\d+$/

export function parseCount(value: string): number {
  const text = value.trim()

  return INTEGER.test(text) ? Number(text) : 0
}

export function isInteger(value: string): boolean {
  return INTEGER.test(value.trim())
}