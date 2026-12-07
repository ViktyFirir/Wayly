import { useState } from 'react'
import { useParams } from 'react-router'
import BookingSuccess from '../components/BookingSuccess/BookingSuccess'
import BookingForm from '../components/BookingForm/BookingForm'
import BookingSummary from '../components/BookingSummary/BookingSummary'
import BookingTopbar from '../components/BookingTopbar/BookingTopbar'
import NotFound from '../components/NotFound/NotFound'
import { getTourById } from '../data/tours'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Booking, BookingFormValues, Tour } from '../types'
import { createBooking } from '../utils/createBooking'
import { isBookingList } from '../utils/isBooking'
import { parseCount } from '../utils/parseCount'
import './BookingPage.css'

const BOOKINGS_KEY = 'wayly-bookings'

const initialValues: BookingFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  startDate: '',
  duration: '',
  adults: '2',
  children: '0',
  comment: '',
  contactMethod: 'phone',
}

type BookingContentProps = {
  tour: Tour
}

function BookingContent({ tour }: BookingContentProps) {
  const [values, setValues] = useState(initialValues)
  const [isSent, setIsSent] = useState(false)
  const [, setBookings] = useLocalStorage<Booking[]>(BOOKINGS_KEY, [], isBookingList)

  const handleSubmit = (formValues: BookingFormValues) => {
    setBookings((prev) => [...prev, createBooking(formValues, tour)])
    setValues(initialValues)
    setIsSent(true)
  }

  if (isSent) {
    return (
      <div className="booking-page">
        <BookingTopbar tourId={tour.id} />
        <BookingSuccess tour={tour} />
      </div>
    )
  }

  return (
    <div className="booking-page">
      <BookingTopbar tourId={tour.id} />

      <main className="booking-page__main">
        <p className="booking-page__eyebrow">Бронирование путешествия</p>
        <h1 className="booking-page__title">Оформление заказа</h1>
        <p className="booking-page__lead">
          Заполните данные для бронирования. Мы свяжемся с вами, чтобы подтвердить детали поездки.
        </p>

        <div className="booking-page__layout">
          <BookingForm
            tour={tour}
            values={values}
            onChange={setValues}
            onSubmit={handleSubmit}
          />

          <BookingSummary
            tour={tour}
            adults={parseCount(values.adults)}
            children={parseCount(values.children)}
          />
        </div>
      </main>
    </div>
  )
}

function BookingPage() {
  const { id } = useParams()
  const tour = id === undefined ? undefined : getTourById(id)

  if (tour === undefined) {
    return (
      <div className="booking-page">
        <NotFound
          title="Тур не найден"
          text="Оформить можно только существующий тур. Посмотрите другие в каталоге."
        />
      </div>
    )
  }

  return <BookingContent key={tour.id} tour={tour} />
}

export default BookingPage