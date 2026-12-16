import type { ContactMethod } from './data/contactMethods'

export type TourType = 'excursion' | 'beach' | 'author'

export type IncludedKind =
  | 'flight'
  | 'accommodation'
  | 'breakfast'
  | 'transfer'
  | 'guide'
  | 'insurance'

export interface IncludedItem {
  kind: IncludedKind
  text: string
}

export interface ProgramStep {
  dayFrom: number
  dayTo: number
  items: string[]
}

export interface Place {
  name: string
  description: string
  image: string
}

export interface Tour {
  id: string
  title: string
  subtitle: string
  country: string
  type: TourType
  days: number
  price: number
  departure: string
  groupSize: number
  description: string
  image: string
  gallery: string[]
  included: IncludedItem[]
  program: ProgramStep[]
  places: Place[]
  cancellationNote: string
  popularity: number
}

export type ViewMode = 'grid' | 'list'

export interface MenuItem {
  label: string
  position: 'left' | 'right'
  to?: string
}

/** Значения полей формы бронирования: всё строки, как в input */
export interface BookingFormValues {
  firstName: string
  lastName: string
  email: string
  phone: string
  startDate: string
  duration: string
  adults: string
  children: string
  comment: string
  contactMethod: ContactMethod
}

export type BookingFieldName = keyof BookingFormValues

/** Ошибка есть только у тех полей, где значение неверное */
export type BookingFormErrors = Partial<Record<BookingFieldName, string>>

export type BookingStatus = 'new' | 'confirmed' | 'cancelled'

export interface Booking {
  id: string
  tourId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  startDate: string
  duration: number
  adults: number
  children: number
  comment: string
  contactMethod: ContactMethod
  totalPrice: number
  createdAt: string
  status: BookingStatus
}

export type DurationFilter = 'any' | 'short' | 'medium' | 'long'

export interface TourFilters {
  query: string
  types: TourType[]
  maxPrice: number | null
  duration: DurationFilter
}

export type SortKey = 'popularity' | 'price-asc' | 'price-desc' | 'duration'

/** Вход: запоминаем только почту (хранится в localStorage) */
export interface Session {
  email: string
}

/** Профиль для личного кабинета (пока один пользователь из макета) */
export interface User {
  firstName: string
  lastName: string
  email: string
  phone: string
  cardLast4: string
  visitedCountries: number
}

/** Популярное направление на главной */
export interface Destination {
  id: string
  name: string
  image: string
}