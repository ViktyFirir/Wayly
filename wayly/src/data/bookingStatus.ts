import type { BookingStatus } from '../types'

type StatusInfo = {
  label: string
  tone: 'warning' | 'success' | 'danger'
}

export const bookingStatuses: Record<BookingStatus, StatusInfo> = {
  new: { label: 'Ожидает подтверждения', tone: 'warning' },
  confirmed: { label: 'Подтверждено', tone: 'success' },
  cancelled: { label: 'Отменено', tone: 'danger' },
}