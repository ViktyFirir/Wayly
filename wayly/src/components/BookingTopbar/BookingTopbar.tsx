import { Link } from 'react-router'
import logo from '../../assets/logo.png'
import './BookingTopbar.css'

type BookingTopbarProps = {
  /** страница тура, на которую ведёт «Вернуться к туру» */
  tourId: string
}

// Вместо шапки на странице оформления: только логотип и возврат к туру
function BookingTopbar({ tourId }: BookingTopbarProps) {
  return (
    <header className="booking-topbar">
      <Link to="/" className="booking-topbar__brand">
        <img className="booking-topbar__logo" src={logo} alt="Wayly" />
      </Link>
      <Link to={`/tours/${tourId}`} className="booking-topbar__back">
        <span aria-hidden="true">←</span> Вернуться к туру
      </Link>
    </header>
  )
}

export default BookingTopbar