import type { DurationFilter, TourFilters, TourType } from '../types'

export const tourTypes: TourType[] = ['excursion', 'beach', 'author']

export function isTourType(value: string): value is TourType {
  return tourTypes.some((type) => type === value)
}

export const durationOptions: DurationFilter[] = ['any', 'short', 'medium', 'long']

export const durationLabels: Record<DurationFilter, string> = {
  any: 'Любая',
  short: 'До 5 дней',
  medium: '6–8 дней',
  long: '9 дней и больше',
}

export function isDurationFilter(value: string): value is DurationFilter {
  return durationOptions.some((option) => option === value)
}

export const PRICE_MIN = 100
export const PRICE_LIMIT = 10000
export const PRICE_STEP = 100

export const defaultFilters: TourFilters = {
  query: '',
  types: [],
  maxPrice: null,
  duration: 'any',
}