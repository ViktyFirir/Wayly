import { Link } from 'react-router'
import { bookingStatuses } from '../data/bookingStatus'
import { getTourById } from '../data/tours'
import { useBookings } from '../hooks/useBookings'
import type { Booking } from '../types'
import { formatDateRange } from '../utils/formatDateRange'
import { formatPrice } from '../utils/formatPrice'
import { formatTravelers } from '../utils/formatTravelers'
import './BookingsPage.css'

type BookingItemProps = {
  booking: Booking
  onCancel: (id: string) => void
}

function BookingItem({ booking, onCancel }: BookingItemProps) {
  const tour = getTourById(booking.tourId)
  const title = tour === undefined ? 'Тур больше недоступен' : tour.title
  const status = bookingStatuses[booking.status]

  return (
    <li className="bookings__item">
      {tour === undefined ? (
        <span className="bookings__thumb bookings__thumb--empty" aria-hidden="true" />
      ) : (
        <img className="bookings__thumb" src={tour.image} alt="" />
      )}

      <div className="bookings__info">
        <h3 className="bookings__tour">{title}</h3>
        <p className="bookings__meta">
          {formatDateRange(booking.startDate, booking.duration)} ·{' '}
          {formatTravelers(booking.adults, booking.children)}
        </p>
      </div>

      <p className="bookings__price">{formatPrice(booking.totalPrice)}</p>

      <span className={`bookings__badge bookings__badge--${status.tone}`}>{status.label}</span>

      {booking.status !== 'cancelled' && (
        <button
          className="bookings__cancel"
          type="button"
          aria-label={`Отменить бронь: ${title}`}
          onClick={() => onCancel(booking.id)}
        >
          Отменить
        </button>
      )}
    </li>
  )
}

type SectionProps = {
  title: string
  id: string
  items: Booking[]
  onCancel: (id: string) => void
}

function BookingsSection({ title, id, items, onCancel }: SectionProps) {
  return (
    <section className="bookings__panel" aria-labelledby={id}>
      <div className="bookings__panel-head">
        <h2 className="bookings__heading" id={id}>
          {title}
        </h2>
        <p className="bookings__count">{items.length}</p>
      </div>

      <ul className="bookings__list">
        {items.map((booking) => (
          <BookingItem key={booking.id} booking={booking} onCancel={onCancel} />
        ))}
      </ul>
    </section>
  )
}

function BookingsPage() {
  const { bookings, cancelBooking } = useBookings()

  // новые заявки сверху
  const sorted = [...bookings].reverse()
  const active = sorted.filter((booking) => booking.status !== 'cancelled')
  const history = sorted.filter((booking) => booking.status === 'cancelled')

  return (
    <main className="bookings">
      <header className="bookings__header">
        <p className="bookings__eyebrow">Ваши путешествия</p>
        <h1 className="bookings__title">Брони</h1>
        <p className="bookings__subtitle">Управляйте своими бронированиями</p>
      </header>

      {bookings.length === 0 && (
        <section className="bookings__empty">
          <p className="bookings__empty-title">Броней пока нет</p>
          <p className="bookings__empty-text">Оформите заявку на любой тур, и она появится здесь.</p>
          <Link to="/tours" className="bookings__link">
            Перейти в каталог
          </Link>
        </section>
      )}

      {active.length > 0 && (
        <BookingsSection
          title="Активные бронирования"
          id="active-title"
          items={active}
          onCancel={cancelBooking}
        />
      )}

      {history.length > 0 && (
        <BookingsSection
          title="История бронирований"
          id="history-title"
          items={history}
          onCancel={cancelBooking}
        />
      )}
    </main>
  )
}

export default BookingsPage