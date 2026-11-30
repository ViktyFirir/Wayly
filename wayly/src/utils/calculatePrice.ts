import type { Tour } from '../types'

// ребёнок стоит половину цены тура
const CHILD_PRICE_RATIO = 0.5

export function calculatePrice(tour: Tour, adults: number, children: number): number {
  return Math.round(tour.price * adults + tour.price * CHILD_PRICE_RATIO * children)
}