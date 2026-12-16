import { Route, Routes } from 'react-router'
import AccountLayout from './components/AccountLayout/AccountLayout'
import RequireAuth from './components/RequireAuth/RequireAuth'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import SiteLayout from './components/SiteLayout/SiteLayout'
import AccountOverviewPage from './pages/AccountOverviewPage'
import BookingPage from './pages/BookingPage'
import BookingsPage from './pages/BookingsPage'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import RegisterPage from './pages/RegisterPage'
import TourPage from './pages/TourPage'

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/booking/:id" element={<BookingPage />} />

        <Route element={<RequireAuth />}>
          <Route path="/account" element={<AccountLayout />}>
            <Route index element={<AccountOverviewPage />} />
            <Route path="bookings" element={<BookingsPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
          </Route>
        </Route>

        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/tours" element={<CatalogPage />} />
          <Route path="/tours/:id" element={<TourPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App