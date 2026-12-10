import { Link } from 'react-router'
import { destinations } from '../../data/destinations'
import { tours } from '../../data/tours'
import { getCatalogLink } from '../../utils/catalogLink'
import { pluralize, tourForms } from '../../utils/pluralize'
import './DestinationSlider.css'

const TOTAL = destinations.length

// смещение слайда от активного по кругу: -1 слева, 0 в центре, 1 справа
function getOffset(index: number, active: number): number {
  const diff = (index - active + TOTAL) % TOTAL

  return diff > TOTAL / 2 ? diff - TOTAL : diff
}

function getPosition(offset: number): 'prev' | 'active' | 'next' | 'far' {
  if (offset === 0) return 'active'
  if (offset === -1) return 'prev'
  if (offset === 1) return 'next'

  return 'far'
}

function countTours(country: string): number {
  return tours.filter((tour) => tour.country === country).length
}

function DestinationSlider() {
  // пока активная карточка всегда первая, переключение добавим на шаге 2
  const active = 0

  return (
    <section className="slider" aria-labelledby="destinations-title">
      <h2 className="slider__heading" id="destinations-title">
        Популярные направления
      </h2>

      <ul className="slider__stage">
        {destinations.map((destination, index) => {
          const offset = getOffset(index, active)
          const count = countTours(destination.name)

          return (
            <li
              key={destination.id}
              className={`slider__slide slider__slide--${getPosition(offset)}`}
            >
              <Link to={getCatalogLink(destination.name)} className="slider__card">
                <img className="slider__image" src={destination.image} alt="" />
                <span className="slider__card-info">
                  <span className="slider__card-label">Направление</span>
                  <span className="slider__card-name">{destination.name}</span>
                  <span className="slider__card-count">
                    {count} {pluralize(count, tourForms)}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default DestinationSlider