import { useEffect, useRef } from 'react'
import type { Session } from '../../types'
import { parseGoogleCredential } from '../../utils/googleProfile'
import { loadGoogleScript } from '../../utils/loadGoogleScript'
import './GoogleButton.css'

const rawClientId: unknown = import.meta.env.VITE_GOOGLE_CLIENT_ID
const CLIENT_ID = typeof rawClientId === 'string' ? rawClientId : ''

type GoogleButtonProps = {
  text: 'signin_with' | 'signup_with'
  onSuccess: (session: Session) => void
  onError: (message: string) => void
}

function GoogleButton({ text, onSuccess, onError }: GoogleButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null)
  const handlersRef = useRef({ onSuccess, onError })

  useEffect(() => {
    handlersRef.current = { onSuccess, onError }
  })

  useEffect(() => {
    const container = buttonRef.current

    if (CLIENT_ID === '' || container === null) return

    let cancelled = false

    loadGoogleScript()
      .then((google) => {
        if (cancelled) return

        google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: ({ credential }) => {
            const session = parseGoogleCredential(credential)

            if (session === null) {
              handlersRef.current.onError('Не удалось войти через Google. Попробуйте ещё раз')
              return
            }

            handlersRef.current.onSuccess(session)
          },
        })

        google.accounts.id.renderButton(container, {
          theme: 'filled_black',
          size: 'large',
          text,
          width: 320,
          locale: 'ru',
        })
      })
      .catch(() => {
        handlersRef.current.onError('Google сейчас недоступен. Войдите по почте')
      })

    return () => {
      cancelled = true
    }
  }, [text])

  if (CLIENT_ID === '') {
    return <p className="google-button__hint">Вход через Google пока не настроен</p>
  }

  return <div className="google-button" ref={buttonRef} />
}

export default GoogleButton