import { typeLabels } from '../../data/labels'
import type { Tour } from '../../types'
import { calculatePrice } from '../../utils/calculatePrice'
import { formatPrice } from '../../utils/formatPrice'
import { formatTravelers } from '../../utils/formatTravelers'
import './BookingSummary.css'

type BookingSummaryProps = {
  tour: Tour
  adults: number
  children: number
}

function BookingSummary({ tour, adults, children }: BookingSummaryProps) {
  const total = calculatePrice(tour, adults, children)

  return (
    <aside className="summary" aria-labelledby="summary-label">
      <img className="summary__photo" src={tour.image} alt="" />

      <p className="summary__label" id="summary-label">
        Ваше путешествие
      </p>
      <h2 className="summary__title">{tour.title}</h2>
      <p className="summary__meta">{tour.subtitle}</p>
      <p className="summary__meta">{typeLabels[tour.type]} тур</p>

      <dl className="summary__rows">
        <div className="summary__row">
          <dt>Стоимость за человека</dt>
          <dd>от {formatPrice(tour.price)}</dd>
        </div>
        <div className="summary__row">
          <dt>Путешественники</dt>
          <dd>{formatTravelers(adults, children)}</dd>
        </div>
        <div className="summary__row summary__row--total">
          <dt>Предварительная стоимость</dt>
          <dd>от {formatPrice(total)}</dd>
        </div>
      </dl>

      <p className="summary__note">
        Итоговая стоимость зависит от дат, состава группы и выбранных условий поездки.
        Менеджер подтвердит цену перед оплатой.
      </p>
    </aside>
  )
}

export default BookingSummary