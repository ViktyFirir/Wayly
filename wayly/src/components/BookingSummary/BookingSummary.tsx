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

// Карточка «Ваше путешествие». Стоимость не хранится в состоянии, а считается из тура и числа людей
function BookingSummary({ tour, adults, children }: BookingSummaryProps) {
  const total = calculatePrice(tour, adults, children)

  return (
    <section className="summary" aria-labelledby="summary-title">
      <h2 id="summary-title" className="summary__heading">
        Ваше путешествие
      </h2>

      <div className="summary__tour">
        <img className="summary__photo" src={tour.image} alt="" />
        <div className="summary__info">
          <h3 className="summary__title">{tour.title}</h3>
          <p className="summary__country">{tour.country}</p>
          <p className="summary__price">{formatPrice(tour.price)} за человека</p>
        </div>
      </div>

      <dl className="summary__rows">
        <div className="summary__row">
          <dt>Путешественники</dt>
          <dd>{formatTravelers(adults, children)}</dd>
        </div>
        <div className="summary__row summary__row--total">
          <dt>Предварительная стоимость</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      <p className="summary__note">
        Стоимость предварительная: менеджер уточнит её при подтверждении заявки. Ребёнок
        стоит половину цены тура.
      </p>
    </section>
  )
}

export default BookingSummary