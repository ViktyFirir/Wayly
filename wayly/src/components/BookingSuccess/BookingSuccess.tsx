import { Link } from 'react-router'
import type { Tour } from '../../types'
import './BookingSuccess.css'

type BookingSuccessProps = {
  tour: Tour
}

function BookingSuccess({ tour }: BookingSuccessProps) {
  return (
    <section className="success" role="status">
      <h1 className="success__title">Спасибо, заявка отправлена</h1>
      <p className="success__text">
        Мы получили заявку на тур «{tour.title}». Менеджер свяжется с вами выбранным способом
        и подтвердит даты.
      </p>
      <Link to="/tours" className="success__link">
        Перейти в каталог
      </Link>
    </section>
  )
}

export default BookingSuccess