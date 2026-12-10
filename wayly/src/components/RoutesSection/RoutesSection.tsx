import { Link } from 'react-router'
import './RoutesSection.css'

function RoutesSection() {
  return (
    <section className="routes" aria-labelledby="routes-title">
      <div className="routes__content">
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