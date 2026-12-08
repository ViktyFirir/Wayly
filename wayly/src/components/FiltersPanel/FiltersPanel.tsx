import type { ChangeEvent } from 'react'
import {
  durationLabels,
  durationOptions,
  isDurationFilter,
  PRICE_LIMIT,
  PRICE_MIN,
  PRICE_STEP,
  tourTypes,
} from '../../data/filters'
import { typeLabels } from '../../data/labels'
import type { TourFilters, TourType } from '../../types'
import { formatPrice } from '../../utils/formatPrice'
import './FiltersPanel.css'

type FiltersPanelProps = {
  id: string
  filters: TourFilters
  onChange: (filters: TourFilters) => void
  onReset: () => void
}

function FiltersPanel({ id, filters, onChange, onReset }: FiltersPanelProps) {
  const toggleType = (type: TourType) => {
    const types = filters.types.includes(type)
      ? filters.types.filter((item) => item !== type)
      : [...filters.types, type]

    onChange({ ...filters, types })
  }

  // ползунок в крайнем правом положении значит «без ограничения»
  const handlePriceChange = (event: ChangeEvent<HTMLInputElement>) => {
    const price = Number(event.target.value)

    onChange({ ...filters, maxPrice: price >= PRICE_LIMIT ? null : price })
  }

  const handleDurationChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target
    if (!isDurationFilter(value)) return

    onChange({ ...filters, duration: value })
  }

  const sliderValue = filters.maxPrice ?? PRICE_LIMIT

  return (
    <section className="filters" id={id} aria-label="Фильтры">
      <div className="filters__grid">
        <fieldset className="filters__group">
          <legend className="filters__label">Тип тура</legend>
          <div className="filters__types">
            {tourTypes.map((type) => (
              <label key={type} className="filters__check">
                <input
                  type="checkbox"
                  checked={filters.types.includes(type)}
                  onChange={() => toggleType(type)}
                />
                {typeLabels[type]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="filters__group">
          <label className="filters__label" htmlFor={`${id}-price`}>
            Цена, BYN
          </label>
          <div className="filters__price">
            <span>от {PRICE_MIN}</span>
            <input
              id={`${id}-price`}
              className="filters__range"
              type="range"
              min={PRICE_MIN}
              max={PRICE_LIMIT}
              step={PRICE_STEP}
              value={sliderValue}
              onChange={handlePriceChange}
            />
            <output htmlFor={`${id}-price`}>
              {filters.maxPrice === null ? 'любая' : `до ${formatPrice(filters.maxPrice)}`}
            </output>
          </div>
        </div>

        <div className="filters__group">
          <label className="filters__label" htmlFor={`${id}-duration`}>
            Продолжительность
          </label>
          <select
            id={`${id}-duration`}
            className="filters__select"
            value={filters.duration}
            onChange={handleDurationChange}
          >
            {durationOptions.map((option) => (
              <option key={option} value={option}>
                {durationLabels[option]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="button" className="filters__reset" onClick={onReset}>
        Сбросить фильтры
      </button>
    </section>
  )
}

export default FiltersPanel