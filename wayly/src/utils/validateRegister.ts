import { EMAIL } from './validateBooking'
import { PASSWORD_MIN } from './validateLogin'

export type RegisterErrors = {
  name?: string
  email?: string
  password?: string
  repeat?: string
}

export function validateRegister(
  name: string,
  email: string,
  password: string,
  repeat: string,
): RegisterErrors {
  const errors: RegisterErrors = {}

  if (name.length < 2) {
    errors.name = 'Введите имя — хотя бы 2 буквы'
  }

  if (!EMAIL.test(email)) {
    errors.email = 'Введите почту в формате name@example.by'
  }

  if (password.length < PASSWORD_MIN) {
    errors.password = `Пароль — не короче ${PASSWORD_MIN} символов`
  }

  if (repeat !== password) {
    errors.repeat = 'Пароли не совпадают'
  }

  return errors
}