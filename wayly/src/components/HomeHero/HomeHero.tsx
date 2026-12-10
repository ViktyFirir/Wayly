import './HomeHero.css'

function HomeHero() {
  return (
    <section className="home-hero">
      <img className="home-hero__photo" src="/images/hero.jpg" alt="" />

      <h1 className="home-hero__title">
        <span className="home-hero__word">Путешествия</span>
        <span className="visually-hidden"> по всему миру</span>
      </h1>
    </section>
  )
}

export default HomeHero