import type { Booking, BookingFormValues, Tour } from '../types'
import { calculatePrice } from './calculatePrice'
import { parseCount } from './parseCount'

export function createBooking(values: BookingFormValues, tour: Tour): Booking {
  const adults = parseCount(values.adults)
  const children = parseCount(values.children)

  return {
    id: crypto.randomUUID(),
    tourId: tour.id,
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    startDate: values.startDate,
    duration: Number(values.duration),
    adults,
    children,
    comment: values.comment.trim(),
    contactMethod: values.contactMethod,
    totalPrice: calculatePrice(tour, adults, children),
    createdAt: new Date().toISOString(),
    status: 'new',
  }
}