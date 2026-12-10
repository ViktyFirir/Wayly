import { useState, type KeyboardEvent, type MouseEvent } from 'react'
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
  const [active, setActive] = useState(0)

  const go = (step: number) => setActive((current) => (current + step + TOTAL) % TOTAL)

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') go(-1)
    if (event.key === 'ArrowRight') go(1)
  }

  return (
    <section
      className="slider"
      aria-roledescription="карусель"
      aria-labelledby="destinations-title"
      onKeyDown={handleKeyDown}
    >
      <h2 className="slider__heading" id="destinations-title">
        Популярные направления
      </h2>

      <ul className="slider__stage">
        {destinations.map((destination, index) => {
          const offset = getOffset(index, active)
          const isActive = offset === 0
          const count = countTours(destination.name)

          const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
            // боковая карточка выезжает в центр, а тур открывает только центральная
            if (isActive) return
            event.preventDefault()
            setActive(index)
          }

          return (
            <li
              key={destination.id}
              className={`slider__slide slider__slide--${getPosition(offset)}`}
              aria-hidden={!isActive}
            >
              <Link
                to={getCatalogLink(destination.name)}
                className="slider__card"
                tabIndex={isActive ? 0 : -1}
                onClick={handleClick}
              >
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