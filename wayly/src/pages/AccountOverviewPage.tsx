import { user } from '../data/user'
import './AccountOverviewPage.css'

const PASSWORD_DOTS = '••••••••••'

function AccountOverviewPage() {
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
    </main>
  )
}

export default AccountOverviewPage