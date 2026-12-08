import { useState } from 'react'
import EmptyResults from '../components/EmptyResults/EmptyResults'
import FiltersPanel from '../components/FiltersPanel/FiltersPanel'
import SearchBar from '../components/SearchBar/SearchBar'
import TourCard from '../components/TourCard/TourCard'
import ViewToggle from '../components/ViewToggle/ViewToggle'
import { tours } from '../data/tours'
import { defaultFilters } from '../data/filters'
import type { TourFilters, ViewMode } from '../types'
import { filterTours } from '../utils/filterTours'
import { pluralize, tourForms } from '../utils/pluralize'
import './CatalogPage.css'

const FILTERS_ID = 'catalog-filters'

function countActiveFilters(filters: TourFilters): number {
  const active = [
    filters.types.length > 0,
    filters.maxPrice !== null,
    filters.duration !== 'any',
  ]

  return active.filter(Boolean).length
}

function CatalogPage() {
  const [view, setView] = useState<ViewMode>('grid')
  const [filters, setFilters] = useState<TourFilters>(defaultFilters)
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const visibleTours = filterTours(tours, filters)

  const handleSearch = (query: string) => {
    setFilters((prev) => ({ ...prev, query: query.trim() }))
  }

  const handleReset = () => setFilters(defaultFilters)

  return (
    <main className="catalog">
      <section className="catalog__hero">
        <h1 className="catalog__title">Найдите своё следующее путешествие</h1>
        <p className="catalog__subtitle">
          Подберите маршрут по настроению, направлению и бюджету. Мы собрали
          путешествия, к которым хочется возвращаться.
        </p>
      </section>

      <SearchBar
        query={filters.query}
        activeFilters={countActiveFilters(filters)}
        isFiltersOpen={isFiltersOpen}
        controlsId={FILTERS_ID}
        onSearch={handleSearch}
        onToggleFilters={() => setIsFiltersOpen((open) => !open)}
      />

      {isFiltersOpen && (
        <FiltersPanel
          id={FILTERS_ID}
          filters={filters}
          onChange={setFilters}
          onReset={handleReset}
        />
      )}

      <div className="catalog__bar">
        <p className="catalog__count" aria-live="polite">
          Найдено {visibleTours.length} {pluralize(visibleTours.length, tourForms)}
        </p>
        <ViewToggle value={view} onChange={setView} />
      </div>

      {visibleTours.length === 0 ? (
        <EmptyResults onReset={handleReset} />
      ) : (
        <div className={`catalog__list catalog__list--${view}`}>
          {visibleTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} view={view} />
          ))}
        </div>
      )}
    </main>
  )
}

export default CatalogPage