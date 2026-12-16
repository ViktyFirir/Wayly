
import { Link } from 'react-router'
import arrow from '../../assets/icons/arrow-right.svg'
import { destinations } from '../../data/destinations'
import { getCatalogLink } from '../../utils/catalogLink'
import './HomeHero.css'

const featured = destinations[0]

function HomeHero() {
  return (
    <section className="home-hero">

      <img
        className="home-hero__photo"
        src="/images/preview.png"
        alt=""
      />

      <h1 className="home-hero__title">
        <span className="home-hero__word">
          Путешествия
        </span>

        <span className="home-hero__subtitle">
          по всему миру
        </span>
      </h1>

      <img
        className="home-hero__front"
        src="/images/preview2.png"
        alt=""
      />

      <div className="home-hero__bottom">

        <div className="home-hero__intro">

          <p className="home-hero__tagline">
            Мы создаём
            <br />
            путешествия,
            <br />
            которые вдохновляют
          </p>

          <Link to="/tours" className="home-hero__cta">
            <span className="home-hero__cta-icon">
              <img src={arrow} alt="" width={16} height={11} />
            </span>
            Подобрать тур
          </Link>

        </div>

        <Link
          to={getCatalogLink(featured.name)}
          className="home-hero__card"
        >
          <img
            className="home-hero__card-image"
            src={featured.image}
            alt=""
          />

          <span className="home-hero__card-label">
            Популярное направление
          </span>

          <span className="home-hero__card-name">
            {featured.name}
          </span>
        </Link>

      </div>
    </section>
  )
}

export default HomeHero
