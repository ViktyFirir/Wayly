import { Route, Routes } from 'react-router'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import SiteLayout from './components/SiteLayout/SiteLayout'
import BookingPage from './pages/BookingPage'
import CatalogPage from './pages/CatalogPage'
import NotFoundPage from './pages/NotFoundPage'
import TourPage from './pages/TourPage'

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* Оформление заказа без обычной шапки и подвала */}
        <Route path="/booking/:id" element={<BookingPage />} />

        <Route element={<SiteLayout />}>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/tours" element={<CatalogPage />} />
          <Route path="/tours/:id" element={<TourPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App