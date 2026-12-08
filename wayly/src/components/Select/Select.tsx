import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronDownIcon } from '../Icons/Icons'
import './Select.css'

export type SelectOption<T extends string> = {
  value: T
  label: string
}

type SelectProps<T extends string> = {
  /** id кнопки: к нему можно привязать внешний <label htmlFor> */
  id?: string
  ariaLabel?: string
  /** серая подпись внутри кнопки перед значением, например «Сортировка:» */
  prefix?: string
  value: T
  options: SelectOption<T>[]
  size?: 'default' | 'compact'
  /** с какой стороны выравнивается раскрытый список */
  align?: 'left' | 'right'
  onChange: (value: T) => void
}

function Select<T extends string>({
  id,
  ariaLabel,
  prefix,
  value,
  options,
  size = 'default',
  align = 'left',
  onChange,
}: SelectProps<T>) {
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const selectedIndex = options.findIndex((option) => option.value === value)
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(Math.max(selectedIndex, 0))

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)

    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isOpen])

  const open = () => {
    setActiveIndex(Math.max(selectedIndex, 0))
    setIsOpen(true)
  }

  const choose = (index: number) => {
    const option = options[index]
    if (option !== undefined) onChange(option.value)
    setIsOpen(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        if (isOpen) setActiveIndex((index) => Math.min(index + 1, last))
        else open()
        break
      case 'ArrowUp':
        event.preventDefault()
        if (isOpen) setActiveIndex((index) => Math.max(index - 1, 0))
        else open()
        break
      case 'Home':
        if (isOpen) {
          event.preventDefault()
          setActiveIndex(0)
        }
        break
      case 'End':
        if (isOpen) {
          event.preventDefault()
          setActiveIndex(last)
        }
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (isOpen) choose(activeIndex)
        else open()
        break
      case 'Escape':
        if (isOpen) {
          event.preventDefault()
          setIsOpen(false)
        }
        break
      case 'Tab':
        setIsOpen(false)
        break
    }
  }

  const selected = options[selectedIndex]

  return (
    <div className={`select select--${size} select--${align}`} ref={rootRef}>
      <button
        type="button"
        id={id}
        className={`select__button ${isOpen ? 'select__button--open' : ''}`}
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={isOpen ? `${listId}-${activeIndex}` : undefined}
        onClick={() => (isOpen ? setIsOpen(false) : open())}
        onKeyDown={handleKeyDown}
        // пробел на кнопке срабатывает как клик при отпускании: отменяем, он уже обработан
        onKeyUp={(event) => {
          if (event.key === ' ') event.preventDefault()
        }}
        onBlur={() => setIsOpen(false)}
      >
        {prefix !== undefined && <span className="select__prefix">{prefix}</span>}
        <span className="select__value">{selected?.label}</span>
        <span className="select__chevron">
          <ChevronDownIcon />
        </span>
      </button>

      {isOpen && (
        <ul className="select__list" id={listId} role="listbox" aria-label={ariaLabel}>
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={option.value === value}
              className={`select__option ${
                index === activeIndex ? 'select__option--active' : ''
              } ${option.value === value ? 'select__option--selected' : ''}`}
              // не даём кнопке потерять фокус до клика по пункту
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => choose(index)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Select