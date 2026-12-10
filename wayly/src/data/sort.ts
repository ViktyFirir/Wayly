import type { SortKey } from '../types'

export const sortKeys: SortKey[] = ['popularity', 'price-asc', 'price-desc', 'duration']

export const sortLabels: Record<SortKey, string> = {
  popularity: 'По популярности',
  'price-asc': 'Сначала дешёвые',
  'price-desc': 'Сначала дорогие',
  duration: 'По длительности',
}

export const defaultSort: SortKey = 'popularity'

export function isSortKey(value: string): value is SortKey {
  return sortKeys.some((key) => key === value)
}