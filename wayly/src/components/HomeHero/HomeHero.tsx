import { Link } from 'react-router'
import arrow from '../../assets/icons/arrow-right.svg'
import './HomeHero.css'

function HomeHero() {
  return (
    <section className="home-hero">
      <img className="home-hero__photo" src="/images/hero.jpg" alt="" />

      <h1 className="home-hero__title">
        <span className="home-hero__word">Путешествия</span>
        <span className="visually-hidden"> по всему миру</span>
      </h1>

      
      <img className="home-hero__front" src="/images/hero-front.webp" alt="" />
      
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
      </div>
    </section>
  )
}

export default HomeHero