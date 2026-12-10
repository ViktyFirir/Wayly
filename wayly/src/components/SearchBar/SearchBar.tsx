import { useEffect, useState, type FormEvent } from 'react'
import arrow from '../../assets/icons/arrow-right.svg'
import search from '../../assets/icons/search.svg'
import { ChevronDownIcon, SlidersIcon } from '../Icons/Icons'
import './SearchBar.css'

// пауза после последней набранной буквы, после неё поиск применяется сам
const SEARCH_DELAY = 300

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
  // черновик: то, что набрано в поле
  const [draft, setDraft] = useState(query)
  // последний запрос, который мы сами отправили вверх
  const [sent, setSent] = useState(query)

  const [prevQuery, setPrevQuery] = useState(query)

  // запрос изменился не нами (сброс, ссылка): поле показывает его
  if (query !== prevQuery) {
    setPrevQuery(query)
    if (query !== sent) {
      setSent(query)
      setDraft(query)
    }
  }

  const send = (value: string) => {
    setSent(value)
    onSearch(value)
  }

  // динамический поиск: применяется после паузы в наборе
  useEffect(() => {
    const value = draft.trim()
    if (value === sent) return

    const timer = setTimeout(() => {
      setSent(value)
      onSearch(value)
    }, SEARCH_DELAY)

    return () => clearTimeout(timer)
  }, [draft, sent, onSearch])

  // Enter и «Найти туры» применяют запрос сразу, не дожидаясь паузы
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    send(draft.trim())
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