import DestinationSlider from '../components/DestinationSlider/DestinationSlider'
import HomeHero from '../components/HomeHero/HomeHero'
import RoutesSection from '../components/RoutesSection/RoutesSection'
import StatsStrip from '../components/StatsStrip/StatsStrip'
import './HomePage.css'

function HomePage() {
  return (
    <main className="home">
      <HomeHero />
      <DestinationSlider />
      <StatsStrip />
      <RoutesSection />
    </main>
  )
}

export default HomePage