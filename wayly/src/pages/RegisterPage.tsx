import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import AuthField from '../components/AuthField/AuthField'
import GoogleButton from '../components/GoogleButton/GoogleButton'
import { useAuth } from '../hooks/useAuth'
import type { Session } from '../types'
import { createSalt, hashPassword } from '../utils/hashPassword'
import { validateRegister, type RegisterErrors } from '../utils/validateRegister'
import './LoginPage.css'

function RegisterPage() {
  const { user, findAccount, login, register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeat, setRepeat] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  if (user !== null) return <Navigate to="/account" replace />

  const errors = validateRegister(name.trim(), email.trim(), password, repeat)
  const visible: RegisterErrors = submitted ? errors : {}

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    setFormError(null)

    if (Object.keys(errors).length > 0) return

    if (findAccount(email.trim()) !== undefined) {
      setFormError('Эта почта уже зарегистрирована. Войдите')
      return
    }

    const salt = createSalt()
    const passwordHash = await hashPassword(password, salt)

    register({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      salt,
      passwordHash,
    })
    void navigate('/account')
  }

  const handleGoogle = (session: Session) => {
    login(session)
    void navigate('/account')
  }

  return (
    <main className="login">
      <form className="login__form" onSubmit={(event) => void handleSubmit(event)} noValidate>
        <h1 className="login__title">Регистрация</h1>
        <p className="login__subtitle">Создайте аккаунт, чтобы бронировать туры</p>

        <AuthField
          id="register-name"
          label="Имя"
          type="text"
          autoComplete="given-name"
          value={name}
          error={visible.name}
          onChange={setName}
        />

        <AuthField
          id="register-email"
          label="Почта"
          type="email"
          autoComplete="email"
          value={email}
          error={visible.email}
          onChange={setEmail}
        />

        <AuthField
          id="register-password"
          label="Пароль"
          type="password"
          autoComplete="new-password"
          value={password}
          error={visible.password}
          onChange={setPassword}
        />

        <AuthField
          id="register-repeat"
          label="Повторите пароль"
          type="password"
          autoComplete="new-password"
          value={repeat}
          error={visible.repeat}
          onChange={setRepeat}
        />

        {formError !== null && (
          <p className="login__form-error" role="alert">
            {formError}
          </p>
        )}

        <button className="login__submit" type="submit">
          Зарегистрироваться
        </button>

        <div className="login__divider">или</div>

        <GoogleButton text="signup_with" onSuccess={handleGoogle} onError={setFormError} />

        <p className="login__switch">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </form>
    </main>
  )
}

export default RegisterPage