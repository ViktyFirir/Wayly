import type { SortKey, Tour } from '../types'

const comparators: Record<SortKey, (a: Tour, b: Tour) => number> = {
  popularity: (a, b) => b.popularity - a.popularity,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  duration: (a, b) => a.days - b.days,
}

export function sortTours(tours: Tour[], sort: SortKey): Tour[] {
  // sort меняет массив на месте, поэтому сортируем копию
  return [...tours].sort(comparators[sort])
}