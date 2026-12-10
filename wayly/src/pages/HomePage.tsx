import DestinationSlider from '../components/DestinationSlider/DestinationSlider'
import HomeHero from '../components/HomeHero/HomeHero'
import './HomePage.css'

function HomePage() {
  return (
    <main className="home">
      <HomeHero />
      <DestinationSlider />
    </main>
  )
}

export default HomePage