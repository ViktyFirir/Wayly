import './AuthField.css'

type AuthFieldProps = {
  id: string
  label: string
  type: 'text' | 'email' | 'password'
  autoComplete: string
  value: string
  error?: string
  onChange: (value: string) => void
}

function AuthField({ id, label, type, autoComplete, value, error, onChange }: AuthFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className="auth-field">
      <label className="auth-field__label" htmlFor={id}>
        {label}
      </label>
      <input
        className="auth-field__input"
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        aria-invalid={error !== undefined}
        aria-describedby={error === undefined ? undefined : errorId}
        onChange={(event) => onChange(event.target.value)}
      />
      {error !== undefined && (
        <p className="auth-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  )
}

export default AuthField