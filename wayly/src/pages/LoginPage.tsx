import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import AuthField from '../components/AuthField/AuthField'
import GoogleButton from '../components/GoogleButton/GoogleButton'
import { useAuth } from '../hooks/useAuth'
import type { Session } from '../types'
import { hashPassword } from '../utils/hashPassword'
import { validateLogin, type LoginErrors } from '../utils/validateLogin'
import './LoginPage.css'

function LoginPage() {
  const { user, findAccount, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  if (user !== null) return <Navigate to="/account" replace />

  const errors = validateLogin(email.trim(), password)
  const visible: LoginErrors = submitted ? errors : {}

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    setFormError(null)

    if (errors.email !== undefined || errors.password !== undefined) return

    const account = findAccount(email.trim())

    if (account === undefined) {
      setFormError('Аккаунта с такой почтой нет. Зарегистрируйтесь')
      return
    }

    const passwordHash = await hashPassword(password, account.salt)

    if (passwordHash !== account.passwordHash) {
      setFormError('Неверный пароль')
      return
    }

    login({ email: account.email, name: account.name })
    void navigate('/account')
  }

  const handleGoogle = (session: Session) => {
    login(session)
    void navigate('/account')
  }

  return (
    <main className="login">
      <form className="login__form" onSubmit={(event) => void handleSubmit(event)} noValidate>
        <h1 className="login__title">Вход</h1>
        <p className="login__subtitle">Личный кабинет и избранные туры</p>

        <AuthField
          id="login-email"
          label="Почта"
          type="email"
          autoComplete="email"
          value={email}
          error={visible.email}
          onChange={setEmail}
        />

        <AuthField
          id="login-password"
          label="Пароль"
          type="password"
          autoComplete="current-password"
          value={password}
          error={visible.password}
          onChange={setPassword}
        />

        {formError !== null && (
          <p className="login__form-error" role="alert">
            {formError}
          </p>
        )}

        <button className="login__submit" type="submit">
          Войти
        </button>

        <div className="login__divider">или</div>

        <GoogleButton text="signin_with" onSuccess={handleGoogle} onError={setFormError} />

        <p className="login__switch">
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </p>
      </form>
    </main>
  )
}

export default LoginPage