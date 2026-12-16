import { useLocation } from 'react-router'
import { user } from '../../data/user'
import { BellIcon } from '../Icons/Icons'
import './AccountTopbar.css'

const sections: Record<string, string> = {
  '/account': 'Личный кабинет',
  '/account/bookings': 'Брони',
  '/account/favorites': 'Избранное',
}

function AccountTopbar() {
  const { pathname } = useLocation()
  const section = sections[pathname] ?? 'Личный кабинет'

  return (
    <div className="topbar">
      <p className="topbar__crumb">Wayly · {section}</p>

      <div className="topbar__actions">
        <button className="topbar__bell" type="button" aria-label="Уведомления">
          <BellIcon />
        </button>
        <p className="topbar__user">
          <span className="topbar__avatar" aria-hidden="true">
            {user.firstName.charAt(0)}
          </span>
          {user.firstName}
        </p>
      </div>
    </div>
  )
}

export default AccountTopbar