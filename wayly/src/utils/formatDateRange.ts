const fullFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const dayMonthFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
})

// дату собираем из частей, чтобы не зависеть от часового пояса
function parseDate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number)

  return new Date(year, month - 1, day)
}


export function formatDateRange(start: string, days: number): string {
  const from = parseDate(start)
  if (Number.isNaN(from.getTime())) return start

  const to = new Date(from.getFullYear(), from.getMonth(), from.getDate() + Math.max(days, 1) - 1)

  if (from.getFullYear() !== to.getFullYear()) {
    return `${fullFormatter.format(from)} – ${fullFormatter.format(to)}`
  }

  if (from.getMonth() === to.getMonth()) {
    return `${from.getDate()}–${dayMonthFormatter.format(to)} ${to.getFullYear()}`
  }

  return `${dayMonthFormatter.format(from)} – ${dayMonthFormatter.format(to)} ${to.getFullYear()}`
}