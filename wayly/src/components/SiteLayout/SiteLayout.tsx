import { Outlet } from 'react-router'
import Footer from '../Footer/Footer'
import Header from '../Header/Header'
import './SiteLayout.css'

// Обычные страницы сайта: общий фон, шапка и подвал
function SiteLayout() {
  return (
    <div className="page">
      {/* Общий фон для каталога и баннера в подвале */}
      <div className="page__bg" aria-hidden="true">
        <img className="page__bg-image" src="/images/banner.jpg" alt="" />
      </div>

      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}

export default SiteLayout