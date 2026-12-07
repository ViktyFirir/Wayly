import { isContactMethod } from '../data/contactMethods'
import type { Booking, BookingStatus } from '../types'

const statuses: BookingStatus[] = ['new', 'confirmed', 'cancelled']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isBookingStatus(value: unknown): value is BookingStatus {
  return statuses.some((status) => status === value)
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

export function isBooking(value: unknown): value is Booking {
  if (!isRecord(value)) return false

  return (
    typeof value.id === 'string' &&
    typeof value.tourId === 'string' &&
    typeof value.firstName === 'string' &&
    typeof value.lastName === 'string' &&
    typeof value.email === 'string' &&
    typeof value.phone === 'string' &&
    typeof value.startDate === 'string' &&
    isCount(value.duration) &&
    isCount(value.adults) &&
    isCount(value.children) &&
    typeof value.comment === 'string' &&
    typeof value.contactMethod === 'string' &&
    isContactMethod(value.contactMethod) &&
    typeof value.totalPrice === 'number' &&
    Number.isFinite(value.totalPrice) &&
    typeof value.createdAt === 'string' &&
    isBookingStatus(value.status)
  )
}

export function isBookingList(value: unknown): value is Booking[] {
  return Array.isArray(value) && value.every(isBooking)
}