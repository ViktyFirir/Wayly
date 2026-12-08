import { useState, type FormEvent } from 'react'
import arrow from '../../assets/icons/arrow-right.svg'
import search from '../../assets/icons/search.svg'
import { ChevronDownIcon, SlidersIcon } from '../Icons/Icons'
import './SearchBar.css'

type SearchBarProps = {
  /** применённый запрос: тот, по которому сейчас отфильтрован каталог */
  query: string
  activeFilters: number
  isFiltersOpen: boolean
  controlsId: string
  onSearch: (query: string) => void
  onToggleFilters: () => void
}

function SearchBar({
  query,
  activeFilters,
  isFiltersOpen,
  controlsId,
  onSearch,
  onToggleFilters,
}: SearchBarProps) {
  // черновик: то, что набрано в поле; в каталог попадает только при поиске
  const [draft, setDraft] = useState(query)
  const [prevQuery, setPrevQuery] = useState(query)

  // если применённый запрос изменился снаружи (сброс, ссылка), поле показывает его
  if (query !== prevQuery) {
    setPrevQuery(query)
    setDraft(query)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(draft)
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <img className="search-bar__icon" src={search} alt="" />
      <input
        className="search-bar__input"
        type="search"
        name="query"
        aria-label="Поиск туров"
        placeholder="Куда хотите отправиться? Название тура, страна или город"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />

      <button
        type="button"
        className="search-bar__filters"
        aria-expanded={isFiltersOpen}
        aria-controls={controlsId}
        onClick={onToggleFilters}
      >
        <SlidersIcon />
        Фильтры
        {activeFilters > 0 && <span className="search-bar__badge">{activeFilters}</span>}
        <span
          className={`search-bar__chevron ${isFiltersOpen ? 'search-bar__chevron--open' : ''}`}
        >
          <ChevronDownIcon />
        </span>
      </button>

      <button type="submit" className="search-bar__submit">
        Найти туры
        <img src={arrow} alt="" width={16} height={16} />
      </button>
    </form>
  )
}

export default SearchBar