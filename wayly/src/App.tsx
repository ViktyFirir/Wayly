import { Route, Routes } from 'react-router'
import AccountLayout from './components/AccountLayout/AccountLayout'
import RequireAuth from './components/RequireAuth/RequireAuth'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import SiteLayout from './components/SiteLayout/SiteLayout'
import BookingPage from './pages/BookingPage'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import TourPage from './pages/TourPage'
import HomeHero from './components/HomeHero/HomeHero'
function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/booking/:id" element={<BookingPage />} />

        <Route element={<RequireAuth />}>
          <Route element={<AccountLayout />}>
            <Route path="/favorites" element={<FavoritesPage />} />
          </Route>
        </Route>

        <Route element={<SiteLayout />}>
          <Route path='/test' element={<HomeHero/>}></Route>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/tours" element={<CatalogPage />} />
          <Route path="/tours/:id" element={<TourPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App