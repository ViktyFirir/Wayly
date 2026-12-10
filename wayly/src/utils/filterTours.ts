import type { DurationFilter, Tour, TourFilters } from '../types'

const durationRules: Record<DurationFilter, (days: number) => boolean> = {
  any: () => true,
  short: (days) => days <= 5,
  medium: (days) => days >= 6 && days <= 8,
  long: (days) => days >= 9,
}

function matchesQuery(tour: Tour, query: string): boolean {
  const needle = query.trim().toLowerCase()
  if (needle === '') return true

  const haystack = [tour.title, tour.country, ...tour.places.map((place) => place.name)]

  return haystack.some((text) => text.toLowerCase().includes(needle))
}

export function filterTours(tours: Tour[], filters: TourFilters): Tour[] {
  return tours.filter(
    (tour) =>
      matchesQuery(tour, filters.query) &&
      (filters.types.length === 0 || filters.types.includes(tour.type)) &&
      (filters.maxPrice === null || tour.price <= filters.maxPrice) &&
      durationRules[filters.duration](tour.days),
  )
}