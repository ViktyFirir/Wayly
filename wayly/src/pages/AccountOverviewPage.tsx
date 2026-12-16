import { user } from '../data/user'
import { useBookings } from '../hooks/useBookings'
import { useFavorites } from '../hooks/useFavorites'
import { formatCount } from '../utils/formatCount'
import './AccountOverviewPage.css'

const PASSWORD_DOTS = '••••••••••'

type Stat = {
  value: number
  label: string
}

function AccountOverviewPage() {
  const { bookings } = useBookings()
  const { favorites } = useFavorites()

  const activeBookings = bookings.filter((booking) => booking.status !== 'cancelled')

  const stats: Stat[] = [
    { value: activeBookings.length, label: 'Активные бронирования' },
    { value: user.visitedCountries, label: 'Посещённых стран' },
    { value: favorites.length, label: 'Туров в избранном' },
  ]

  return (
    <main className="overview">
      <header className="overview__header">
        <div>
          <p className="overview__eyebrow">Ваш профиль</p>
          <h1 className="overview__title">Добро пожаловать, {user.firstName}</h1>
          <p className="overview__subtitle">Всё для ваших путешествий — в одном месте</p>
        </div>
        <button className="overview__edit" type="button">
          Редактировать профиль
        </button>
      </header>

      <div className="overview__top">
        <section className="overview__profile" aria-labelledby="profile-title">
          <span className="overview__avatar" aria-hidden="true">
            {user.firstName.charAt(0)}
          </span>

          <div>
            <h2 className="overview__heading" id="profile-title">
              {user.firstName} {user.lastName}
            </h2>
            <p className="overview__row">
              E-mail: <span>{user.email}</span>
            </p>
            <p className="overview__row">
              Телефон: <span>{user.phone}</span>
            </p>
            <p className="overview__row">
              Пароль: <span>{PASSWORD_DOTS}</span>
            </p>
            <button className="overview__text-btn" type="button">
              Изменить информацию
            </button>
          </div>
        </section>

        <section className="overview__payment" aria-labelledby="payment-title">
          <h2 className="overview__heading" id="payment-title">
            Платёжные данные
          </h2>
          <p className="overview__label">Номер карты</p>
          <p className="overview__card">•••• •••• •••• {user.cardLast4}</p>
          <button className="overview__card-btn" type="button">
            Изменить карту
          </button>
        </section>
      </div>

      <ul className="overview__stats">
        {stats.map((stat) => (
          <li key={stat.label} className="overview__stat">
            <span className="overview__stat-value">{formatCount(stat.value)}</span>
            <span className="overview__stat-label">{stat.label}</span>
          </li>
        ))}
      </ul>

      <section className="overview__banner" aria-labelledby="banner-title">
        <img className="overview__banner-image" src="/images/santorini-flowers.jpg" alt="" />
        <div className="overview__banner-copy">
          <p className="overview__banner-label">Wayly Journeys</p>
          <h2 className="overview__banner-title" id="banner-title">
            Мир ближе, чем кажется
          </h2>
          <p className="overview__banner-text">Время выбрать следующее направление</p>
        </div>
      </section>
    </main>
  )
}

export default AccountOverviewPage