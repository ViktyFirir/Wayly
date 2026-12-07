function pad(value: number): string {
  return String(value).padStart(2, '0')
}

// местная дата, без toISOString: он считает в UTC
export function getTomorrow(): string {
  const date = new Date()
  date.setDate(date.getDate() + 1)

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}