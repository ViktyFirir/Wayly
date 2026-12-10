import { useState } from 'react'
import { Link } from 'react-router'
import TourCard from '../components/TourCard/TourCard'
import ViewToggle from '../components/ViewToggle/ViewToggle'
import { getTourById } from '../data/tours'
import { useFavorites } from '../hooks/useFavorites'
import type { Tour, ViewMode } from '../types'
import { directionForms, pluralize } from '../utils/pluralize'
import './FavoritesPage.css'

function FavoritesPage() {
  const [view, setView] = useState<ViewMode>('grid')
  const { favorites } = useFavorites()

  // порядок как в избранном; id, которых уже нет в каталоге, пропускаем
  const tours: Tour[] = []
  for (const id of favorites) {
    const tour = getTourById(id)
    if (tour !== undefined) tours.push(tour)
  }

  return (
    <main className="favorites">
      <header className="favorites__header">
        <div>
          <p className="favorites__eyebrow">Сохранённые направления</p>
          <h1 className="favorites__title">Избранное</h1>
          <p className="favorites__subtitle">Туры, к которым хочется вернуться</p>
        </div>
        <ViewToggle value={view} onChange={setView} />
      </header>

      <section className="favorites__panel" aria-labelledby="favorites-heading">
        <div className="favorites__panel-head">
          <h2 className="favorites__heading" id="favorites-heading">
            Ваши любимые туры
          </h2>
          <p className="favorites__count" aria-live="polite">
            {tours.length} {pluralize(tours.length, directionForms)}
          </p>
        </div>

        {tours.length === 0 ? (
          <div className="favorites__empty">
            <p className="favorites__empty-title">В избранном пока пусто</p>
            <p className="favorites__empty-text">
              Нажмите на сердечко у тура в каталоге, и он появится здесь.
            </p>
            <Link to="/tours" className="favorites__link">
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <div className={`favorites__list favorites__list--${view}`}>
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} view={view} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default FavoritesPage