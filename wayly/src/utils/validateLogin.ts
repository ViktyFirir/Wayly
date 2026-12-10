import { EMAIL } from './validateBooking'

export const PASSWORD_MIN = 6

export type LoginErrors = {
  email?: string
  password?: string
}

export function validateLogin(email: string, password: string): LoginErrors {
  const errors: LoginErrors = {}

  if (!EMAIL.test(email)) {
    errors.email = 'Введите почту в формате name@example.by'
  }

  if (password.length < PASSWORD_MIN) {
    errors.password = `Пароль — не короче ${PASSWORD_MIN} символов`
  }

  return errors
}