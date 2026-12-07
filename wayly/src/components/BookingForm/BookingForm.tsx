import {
  useRef,
  useState,
  type ChangeEvent,
  type Dispatch,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
  type SetStateAction,
} from 'react'
import {
  contactMethodLabels,
  contactMethods,
  isContactMethod,
} from '../../data/contactMethods'
import type {
  BookingFieldName,
  BookingFormErrors,
  BookingFormValues,
  Tour,
} from '../../types'
import { getTomorrow } from '../../utils/dates'
import { getDurationOptions } from '../../utils/getDurationOptions'
import { dayForms, pluralize } from '../../utils/pluralize'
import { fieldOrder, isFieldName, validate } from '../../utils/validateBooking'
import './BookingForm.css'

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
type TextFieldName = Exclude<BookingFieldName, 'contactMethod'>

function isTextFieldName(name: string): name is TextFieldName {
  return name !== 'contactMethod' && isFieldName(name)
}

type BookingFormProps = {
  tour: Tour
  values: BookingFormValues
  onChange: Dispatch<SetStateAction<BookingFormValues>>
  onSubmit: (values: BookingFormValues) => void
}

type FieldProps = {
  name: BookingFieldName
  label: string
  error: string | undefined
  wide?: boolean
  children: ReactNode
}

function Field({ name, label, error, wide = false, children }: FieldProps) {
  return (
    <div className={wide ? 'form-field form-field--wide' : 'form-field'}>
      <label className="form-field__label" htmlFor={`field-${name}`}>
        {label}
      </label>
      {children}
      {error !== undefined && (
        <p className="form-field__error" id={`field-${name}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

function BookingForm({ tour, values, onChange, onSubmit }: BookingFormProps) {
  const [touched, setTouched] = useState<Partial<Record<BookingFieldName, boolean>>>({})
  const fieldRefs = useRef<Partial<Record<BookingFieldName, FieldElement | null>>>({})

  const errors = validate(values, tour)
  const visibleErrors: BookingFormErrors = {}
  for (const name of fieldOrder) {
    if (touched[name] === true) visibleErrors[name] = errors[name]
  }

  const handleChange = (event: ChangeEvent<FieldElement>) => {
    const { name, value } = event.target
    if (!isTextFieldName(name)) return

    onChange((prev) => ({ ...prev, [name]: value }))
  }

  const handleContactMethodChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target
    if (!isContactMethod(value)) return

    onChange((prev) => ({ ...prev, contactMethod: value }))
  }

  const handleBlur = (event: FocusEvent<FieldElement>) => {
    const { name } = event.target
    if (!isFieldName(name)) return

    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const allTouched: Partial<Record<BookingFieldName, boolean>> = {}
    for (const name of fieldOrder) allTouched[name] = true
    setTouched(allTouched)

    const firstInvalid = fieldOrder.find((name) => errors[name] !== undefined)
    if (firstInvalid !== undefined) {
      fieldRefs.current[firstInvalid]?.focus()
      return
    }

    onSubmit(values)
  }

  const fieldProps = (name: BookingFieldName) => ({
    id: `field-${name}`,
    name,
    'aria-invalid': visibleErrors[name] !== undefined,
    'aria-describedby': visibleErrors[name] === undefined ? undefined : `field-${name}-error`,
    onBlur: handleBlur,
    ref: (element: FieldElement | null) => {
      fieldRefs.current[name] = element
    },
  })

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <section className="booking-form__section">
        <h2 className="booking-form__heading">Ваши данные</h2>
        <div className="booking-form__grid">
          <Field name="firstName" label="Имя" error={visibleErrors.firstName}>
            <input
              {...fieldProps('firstName')}
              className="form-field__control"
              type="text"
              autoComplete="given-name"
              value={values.firstName}
              onChange={handleChange}
            />
          </Field>

          <Field name="lastName" label="Фамилия" error={visibleErrors.lastName}>
            <input
              {...fieldProps('lastName')}
              className="form-field__control"
              type="text"
              autoComplete="family-name"
              value={values.lastName}
              onChange={handleChange}
            />
          </Field>

          <Field name="email" label="Электронная почта" error={visibleErrors.email}>
            <input
              {...fieldProps('email')}
              className="form-field__control"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={values.email}
              onChange={handleChange}
            />
          </Field>

          <Field name="phone" label="Телефон" error={visibleErrors.phone}>
            <input
              {...fieldProps('phone')}
              className="form-field__control"
              type="tel"
              autoComplete="tel"
              placeholder="+375 (__) ___-__-__"
              value={values.phone}
              onChange={handleChange}
            />
          </Field>

        </div>
      </section>

      <section className="booking-form__section">
        <h2 className="booking-form__heading">Детали поездки</h2>
        <div className="booking-form__grid">
          <Field name="startDate" label="Дата начала" error={visibleErrors.startDate}>
            <input
              {...fieldProps('startDate')}
              className="form-field__control"
              type="date"
              min={getTomorrow()}
              value={values.startDate}
              onChange={handleChange}
            />
          </Field>

          <Field name="duration" label="Продолжительность" error={visibleErrors.duration}>
            <select
              {...fieldProps('duration')}
              className="form-field__control"
              value={values.duration}
              onChange={handleChange}
            >
              <option value="">Выберите вариант</option>
              {getDurationOptions(tour).map((days) => (
                <option key={days} value={String(days)}>
                  {days} {pluralize(days, dayForms)}
                </option>
              ))}
            </select>
          </Field>

          <Field name="adults" label="Количество взрослых" error={visibleErrors.adults}>
            <input
              {...fieldProps('adults')}
              className="form-field__control"
              type="number"
              inputMode="numeric"
              min={1}
              max={10}
              value={values.adults}
              onChange={handleChange}
            />
          </Field>

          <Field name="children" label="Количество детей" error={visibleErrors.children}>
            <input
              {...fieldProps('children')}
              className="form-field__control"
              type="number"
              inputMode="numeric"
              min={0}
              max={10}
              value={values.children}
              onChange={handleChange}
            />
          </Field>

          <Field
            name="comment"
            label="Комментарий к заказу"
            error={visibleErrors.comment}
            wide
          >
            <textarea
              {...fieldProps('comment')}
              className="form-field__control form-field__control--area"
              rows={4}
              placeholder="Пожелания, вопросы или дополнительная информация"
              value={values.comment}
              onChange={handleChange}
            />
          </Field>
        </div>
      </section>

      <section className="booking-form__section">
        <h2 className="booking-form__heading">Способ связи</h2>
        <div className="booking-form__grid">
          <Field
            name="contactMethod"
            label="Как удобнее связаться?"
            error={visibleErrors.contactMethod}
            wide
          >
            <select
              {...fieldProps('contactMethod')}
              className="form-field__control"
              value={values.contactMethod}
              onChange={handleContactMethodChange}
            >
              {contactMethods.map((method) => (
                <option key={method} value={method}>
                  {contactMethodLabels[method]}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </section>

      <button type="submit" className="booking-form__submit">
        Подтвердить бронирование
      </button>
      <p className="booking-form__agreement">
        Нажимая кнопку, вы отправляете заявку на бронирование и соглашаетесь на обработку
        указанных контактных данных.
      </p>
    </form>
  )
}

export default BookingForm