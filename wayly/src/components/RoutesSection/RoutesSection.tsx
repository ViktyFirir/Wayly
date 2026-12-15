import { Link } from 'react-router'
import './RoutesSection.css'

const DOTS = 4

function RoutesSection() {
  return (
    <section className="routes" aria-labelledby="routes-title">
      <div className="routes__content">
        <ol className="routes__dots" aria-hidden="true">
          {Array.from({ length: DOTS }, (_, index) => (
            <li
              key={index}
              className={index === 1 ? 'routes__dot routes__dot--active' : 'routes__dot'}
            >
              {index === 1 ? 3 : null}
            </li>
          ))}
        </ol>

        <div className="routes__copy">
          <p className="routes__label">Путешествия</p>
          <h2 className="routes__title" id="routes-title">
            Новые маршруты
          </h2>
          <p className="routes__text">
            Открывайте новые страны, исследуйте мир и наслаждайтесь каждым
            моментом.
          </p>
          <Link to="/tours" className="routes__btn">
            Узнать больше
          </Link>
        </div>
      </div>

      <img
        className="routes__image"
        src="/images/italy-town.jpg"
        alt="Итальянский город на склоне у моря"
        loading="lazy"
      />
    </section>
  )
}

export default RoutesSection