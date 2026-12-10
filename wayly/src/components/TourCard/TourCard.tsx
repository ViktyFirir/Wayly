import { Link } from 'react-router'
import { typeLabels } from '../../data/labels'
import { useFavorites } from '../../hooks/useFavorites'
import type { Tour, ViewMode } from '../../types'
import { formatPrice } from '../../utils/formatPrice'
import { dayForms, pluralize } from '../../utils/pluralize'
import { ArrowIcon } from '../ArrowIcon'
import './TourCard.css'

export type TourCardProps = {
  tour: Tour
  view: ViewMode
}

function TourCard({ tour, view }: TourCardProps) {
  const { id, title, country, type, days, price, image } = tour
  const href = `/tours/${id}`
  const { favorites, toggleFavorite } = useFavorites()
  const isFavorite = favorites.includes(id)

  return (
    <article className={`tour-card tour-card--${view}`}>
      <div className="tour-card__media">
        {/* дублирует ссылку в названии, поэтому скрыта от клавиатуры и читалок экрана */}
        <Link to={href} className="tour-card__image-link" aria-hidden="true" tabIndex={-1}>
          <img
            className="tour-card__image"
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </Link>

        <span className="tour-card__country">{country}</span>

        <button
          type="button"
          className={`tour-card__fav ${isFavorite ? 'tour-card__fav--active' : ''}`}
          aria-label={`В избранное: ${title}`}
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(id)}
        >
          <span className="tour-card__heart" aria-hidden="true" />
        </button>

        <div className="tour-card__caption">
          <span className="tour-card__type">{typeLabels[type]}</span>
          <h3 className="tour-card__title">
            <Link to={href}>{title}</Link>
          </h3>
        </div>
      </div>

      <div className="tour-card__body">
        <ul className="tour-card__meta">
          <li>
            {days} {pluralize(days, dayForms)}
          </li>
          <li>Авторская программа</li>
        </ul>

        <div className="tour-card__footer">
          <p className="tour-card__price">
            <span className="tour-card__price-label">Стоимость от</span>
            {formatPrice(price)}
          </p>

          <Link to={href} className="tour-card__go" aria-label={`Подробнее: ${title}`}>
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default TourCard