
import type { Tour } from '../types'

export function getDurationOptions(tour: Tour): number[] {
  return [tour.days, tour.days + 3, tour.days + 7]
}