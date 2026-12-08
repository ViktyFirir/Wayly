import { defaultFilters, isDurationFilter, isTourType, tourTypes } from '../data/filters'
import { defaultSort, isSortKey } from '../data/sort'
import type { SortKey, TourFilters } from '../types'

export type CatalogParams = {
  filters: TourFilters
  sort: SortKey
}

const INTEGER = /^\d+$/

// maxPrice — целое число больше 0, всё остальное игнорируем
function parseMaxPrice(value: string | null): number | null {
  if (value === null || !INTEGER.test(value)) return null

  const price = Number(value)

  return Number.isSafeInteger(price) && price > 0 ? price : null
}

export function parseCatalogParams(params: URLSearchParams): CatalogParams {
  const requestedTypes = (params.get('types') ?? '').split(',').filter(isTourType)
  const duration = params.get('duration') ?? ''
  const sort = params.get('sort') ?? ''

  return {
    filters: {
      query: (params.get('q') ?? '').trim(),
      // порядок как в списке типов, повторы отбрасываются
      types: tourTypes.filter((type) => requestedTypes.includes(type)),
      maxPrice: parseMaxPrice(params.get('maxPrice')),
      duration: isDurationFilter(duration) ? duration : defaultFilters.duration,
    },
    sort: isSortKey(sort) ? sort : defaultSort,
  }
}

// в адрес попадает только то, что отличается от значений по умолчанию
export function buildCatalogParams(filters: TourFilters, sort: SortKey): string {
  const params = new URLSearchParams()

  if (filters.query !== '') params.set('q', filters.query)
  if (filters.types.length > 0) params.set('types', filters.types.join(','))
  if (filters.maxPrice !== null) params.set('maxPrice', String(filters.maxPrice))
  if (filters.duration !== defaultFilters.duration) params.set('duration', filters.duration)
  if (sort !== defaultSort) params.set('sort', sort)

  // запятая в списке типов читается лучше, чем %2C
  return params.toString().replace(/%2C/gi, ',')
}