import type { BookingFieldName, BookingFormErrors, BookingFormValues, Tour } from '../types'
import { getTomorrow } from './dates'
import { isInteger, parseCount } from './parseCount'

const NAME_MIN = 2
const NAME_MAX = 50
const COMMENT_MAX = 500
const ADULTS_MIN = 1
const ADULTS_MAX = 10
const CHILDREN_MAX = 10

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^\+375\d{9}$/

/** Порядок полей в форме: по нему же выбирается первое неверное поле */
export const fieldOrder: BookingFieldName[] = [
  'firstName',
  'lastName',
  'email',
  'phone',
  'startDate',
  'duration',
  'adults',
  'children',
  'contactMethod',
  'comment',
]

export function isFieldName(name: string): name is BookingFieldName {
  return fieldOrder.some((field) => field === name)
}

function validateName(value: string, label: string): string | undefined {
  const length = value.trim().length

  if (length < NAME_MIN || length > NAME_MAX) {
    return `${label}: от ${NAME_MIN} до ${NAME_MAX} символов`
  }

  return undefined
}

export function validate(values: BookingFormValues, tour: Tour): BookingFormErrors {
  const errors: BookingFormErrors = {}

  const firstNameError = validateName(values.firstName, 'Имя')
  if (firstNameError !== undefined) errors.firstName = firstNameError

  const lastNameError = validateName(values.lastName, 'Фамилия')
  if (lastNameError !== undefined) errors.lastName = lastNameError

  if (!EMAIL.test(values.email)) {
    errors.email = 'Введите почту в формате name@example.by'
  }

  const phone = values.phone.replace(/[\s()-]/g, '')
  if (!PHONE.test(phone)) {
    errors.phone = 'Телефон в формате +375 29 123-45-67'
  }

  if (values.startDate === '') {
    errors.startDate = 'Выберите дату начала'
  } else if (values.startDate < getTomorrow()) {
    errors.startDate = 'Дата начала — не раньше завтрашнего дня'
  }

  if (values.duration === '') {
    errors.duration = 'Выберите продолжительность'
  }

  const adultsValid = isInteger(values.adults)
  const adults = parseCount(values.adults)
  if (!adultsValid || adults < ADULTS_MIN || adults > ADULTS_MAX) {
    errors.adults = `Взрослых — целое число от ${ADULTS_MIN} до ${ADULTS_MAX}`
  }

  const childrenValid = isInteger(values.children)
  const children = parseCount(values.children)
  if (!childrenValid || children > CHILDREN_MAX) {
    errors.children = `Детей — целое число от 0 до ${CHILDREN_MAX}`
  } else if (errors.adults === undefined && adults + children > tour.groupSize) {
    errors.children = `В группе не больше ${tour.groupSize} человек вместе с детьми`
  }

  if (values.comment.length > COMMENT_MAX) {
    errors.comment = `Комментарий — не больше ${COMMENT_MAX} символов`
  }

  return errors
}