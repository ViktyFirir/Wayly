export function formatCount(count: number): string {
  return String(count).padStart(2, '0')
}