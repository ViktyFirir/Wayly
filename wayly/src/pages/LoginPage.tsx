import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { validateLogin, type LoginErrors } from '../utils/validateLogin'
import './LoginPage.css'

function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (user !== null) return <Navigate to="/favorites" replace />

  const errors = validateLogin(email.trim(), password)
  const visible: LoginErrors = submitted ? errors : {}

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)

    if (errors.email !== undefined || errors.password !== undefined) return

    login(email.trim())
    void navigate('/favorites')
  }

  return (
    <main className="login">
      <form className="login__form" onSubmit={handleSubmit} noValidate>
        <h1 className="login__title">Вход</h1>
        <p className="login__subtitle">Личный кабинет и избранные туры</p>

        <div className="login__field">
          <label className="login__label" htmlFor="login-email">
            Почта
          </label>
          <input
            className="login__input"
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            aria-invalid={visible.email !== undefined}
            aria-describedby={visible.email === undefined ? undefined : 'login-email-error'}
            onChange={(event) => setEmail(event.target.value)}
          />
          {visible.email !== undefined && (
            <p className="login__error" id="login-email-error">
              {visible.email}
            </p>
          )}
        </div>

        <div className="login__field">
          <label className="login__label" htmlFor="login-password">
            Пароль
          </label>
          <input
            className="login__input"
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            aria-invalid={visible.password !== undefined}
            aria-describedby={
              visible.password === undefined ? undefined : 'login-password-error'
            }
            onChange={(event) => setPassword(event.target.value)}
          />
          {visible.password !== undefined && (
            <p className="login__error" id="login-password-error">
              {visible.password}
            </p>
          )}
        </div>

        <button className="login__submit" type="submit">
          Войти
        </button>
      </form>
    </main>
  )
}

export default LoginPage