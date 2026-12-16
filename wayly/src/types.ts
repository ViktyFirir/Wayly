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
  /** например, «Греция · остров Санторини» */
  subtitle: string
  country: string
  type: TourType
  days: number
  price: number
  /** город вылета в родительном падеже, для подписи «вылет из …» */
  departure: string
  /** максимальный размер группы, человек */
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
  /** с какой стороны от логотипа стоит ссылка в шапке */
  position: 'left' | 'right'
  /** адрес страницы; если не задан, ссылка пока ничего не делает */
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
  /** продолжительность в днях */
  duration: number
  adults: number
  children: number
  comment: string
  contactMethod: ContactMethod
  totalPrice: number
  /** момент отправки, ISO-строка */
  createdAt: string
  status: BookingStatus
}

export type DurationFilter = 'any' | 'short' | 'medium' | 'long'

export interface TourFilters {
  query: string
  /** пустой массив — подходят любые типы */
  types: TourType[]
  /** null — цена не ограничена; 0 тут был бы настоящим ограничением «до 0 BYN» */
  maxPrice: number | null
  duration: DurationFilter
}

export type SortKey = 'popularity' | 'price-asc' | 'price-desc' | 'duration'

/** Вход: запоминаем почту и имя (хранится в localStorage) */
export interface Session {
  email: string
  name: string
}

/** Аккаунт после регистрации: пароль хранится только как хеш с солью */
export interface Account {
  name: string
  email: string
  salt: string
  passwordHash: string
}

/** Профиль для личного кабинета (пока один пользователь из макета) */
export interface User {
  firstName: string
  lastName: string
  email: string
  phone: string
  /** последние 4 цифры карты, строка: ведущие нули не должны пропасть */
  cardLast4: string
  visitedCountries: number
}

/** Популярное направление на главной */
export interface Destination {
  id: string
  name: string
  image: string
}