import type { Booking } from '../types'
import { isBookingList } from '../utils/isBooking'
import { useLocalStorage } from './useLocalStorage'

const BOOKINGS_KEY = 'wayly-bookings'

export function useBookings() {
  const [bookings, setBookings] = useLocalStorage<Booking[]>(BOOKINGS_KEY, [], isBookingList)

  const addBooking = (booking: Booking) => setBookings((current) => [...current, booking])

  // заявку не меняем на месте: собираем новый массив
  const cancelBooking = (id: string) =>
    setBookings((current) =>
      current.map((booking): Booking =>
        booking.id === id ? { ...booking, status: 'cancelled' } : booking,
      ),
    )

  return { bookings, addBooking, cancelBooking }
}