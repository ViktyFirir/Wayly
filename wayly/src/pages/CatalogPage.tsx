import { useState } from 'react'
import { useSearchParams } from 'react-router'
import EmptyResults from '../components/EmptyResults/EmptyResults'
import FiltersPanel from '../components/FiltersPanel/FiltersPanel'
import SearchBar from '../components/SearchBar/SearchBar'
import SortSelect from '../components/SortSelect/SortSelect'
import TourCard from '../components/TourCard/TourCard'
import ViewToggle from '../components/ViewToggle/ViewToggle'
import { tours } from '../data/tours'
import { defaultFilters } from '../data/filters'
import type { SortKey, TourFilters, ViewMode } from '../types'
import { buildCatalogParams, parseCatalogParams } from '../utils/catalogParams'
import { filterTours } from '../utils/filterTours'
import { pluralize, tourForms } from '../utils/pluralize'
import { sortTours } from '../utils/sortTours'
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
  const [searchParams, setSearchParams] = useSearchParams()
  // поиск, фильтры и сортировка живут в адресе: из него же берутся при открытии ссылки
  const { filters, sort } = parseCatalogParams(searchParams)
  const [isFiltersOpen, setIsFiltersOpen] = useState(() => countActiveFilters(filters) > 0)

  const visibleTours = sortTours(filterTours(tours, filters), sort)

  const updateParams = (nextFilters: TourFilters, nextSort: SortKey) => {
    // replace: каждое движение ползунка не должно добавлять запись в историю
    setSearchParams(buildCatalogParams(nextFilters, nextSort), { replace: true })
  }

  const handleSearch = (query: string) => {
    updateParams({ ...filters, query: query.trim() }, sort)
  }

  const handleReset = () => updateParams(defaultFilters, sort)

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
          onChange={(next) => updateParams(next, sort)}
          onReset={handleReset}
        />
      )}

      <div className="catalog__bar">
        <p className="catalog__count" aria-live="polite">
          Найдено {visibleTours.length} {pluralize(visibleTours.length, tourForms)}
        </p>
        <div className="catalog__controls">
          <SortSelect value={sort} onChange={(next) => updateParams(filters, next)} />
          <ViewToggle value={view} onChange={setView} />
        </div>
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