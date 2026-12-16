import type { ReactNode } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import AccountTopbar from '../AccountTopbar/AccountTopbar'
import {
  BagIcon,
  BellIcon,
  CalendarIcon,
  ChatIcon,
  ChevronLeftIcon,
  HeartIcon,
  HomeIcon,
  UserIcon,
} from '../Icons/Icons'
import './AccountLayout.css'

type AccountItem = {
  label: string
  icon: ReactNode
  /** адрес раздела; если не задан, раздел пока не готов */
  to?: string
}

const items: AccountItem[] = [
  { label: 'Главная', icon: <HomeIcon />, to: '/account' },
  { label: 'Брони', icon: <CalendarIcon />, to: '/account/bookings' },
  { label: 'Избранное', icon: <HeartIcon />, to: '/account/favorites' },
  { label: 'Чат с менеджером', icon: <ChatIcon /> },
  { label: 'Мои поездки', icon: <BagIcon /> },
  { label: 'Изменить информацию', icon: <UserIcon /> },
  { label: 'Уведомления', icon: <BellIcon /> },
]

function AccountLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    void navigate('/')
    logout()
  }

  return (
    <div className="account">
      <div className="account__frame">
        <aside className="account__sidebar">
          <Link to="/" className="account__back">
            <ChevronLeftIcon />
            На сайт
          </Link>

          <Link to="/" className="account__brand">
            <span className="account__logo">Wayly</span>
            <span className="account__caption">Личный кабинет</span>
          </Link>

          <nav aria-label="Личный кабинет">
            <ul className="account__nav">
              {items.map((item) => (
                <li key={item.label}>
                  {item.to === undefined ? (
                    <span className="account__link account__link--soon" title="Скоро">
                      {item.icon}
                      {item.label}
                    </span>
                  ) : (
                    <NavLink
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        `account__link ${isActive ? 'account__link--active' : ''}`
                      }
                    >
                      {item.icon}
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="account__help">
            <span className="account__help-logo" aria-hidden="true">
              W
            </span>
            <p className="account__help-text">
              Нужна помощь с путешествием? Мы всегда на связи
            </p>
          </div>

          <button className="account__exit" type="button" onClick={handleLogout}>
            Выход
          </button>
        </aside>

        <div className="account__main">
          <AccountTopbar />
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AccountLayout