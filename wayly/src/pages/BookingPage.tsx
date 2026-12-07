import { useState } from 'react'
import { useParams } from 'react-router'
import BookingSummary from '../components/BookingSummary/BookingSummary'
import BookingTopbar from '../components/BookingTopbar/BookingTopbar'
import NotFound from '../components/NotFound/NotFound'
import { getTourById } from '../data/tours'
import './BookingPage.css'

const DEFAULT_ADULTS = 2
const DEFAULT_CHILDREN = 0

function BookingPage() {
  const { id } = useParams()
  // состояние объявляем до проверки тура: хуки нельзя вызывать после раннего return
  // (поля для изменения чисел появятся на следующем этапе, пока работаем со значениями по умолчанию)
  const [adults] = useState(DEFAULT_ADULTS)
  const [children] = useState(DEFAULT_CHILDREN)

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

  return (
    <div className="booking-page">
      <BookingTopbar tourId={tour.id} />

      <main className="booking-page__main">
        <h1 className="booking-page__title">Оформление заказа</h1>
        <BookingSummary tour={tour} adults={adults} children={children} />
      </main>
    </div>
  )
}

export default BookingPage