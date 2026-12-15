import type { ReactNode } from 'react'
import { PeopleIcon, PlaneIcon, StarIcon } from '../Icons/Icons'
import './StatsStrip.css'

type Stat = {
  value: string
  label: string
  icon: ReactNode
}

const stats: Stat[] = [
  { value: '5000+', label: 'путешественников', icon: <PeopleIcon /> },
  { value: '40', label: 'направлений', icon: <PlaneIcon /> },
  { value: '4,9', label: 'средний рейтинг', icon: <StarIcon /> },
]

function StatsStrip() {
  return (
    <section className="stats" aria-label="Wayly в цифрах">
      <p className="stats__lead">
        <span className="stats__lead-value">10+ лет</span>
        <span className="stats__lead-label">на рынке туристических услуг</span>
      </p>

      <ul className="stats__list">
        {stats.map((stat) => (
          <li key={stat.label} className="stats__item">
            <span className="stats__icon">{stat.icon}</span>
            <span className="stats__value">{stat.value}</span>
            <span className="stats__label">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default StatsStrip