import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

function readValue<T>(key: string, initialValue: T, isValid: (value: unknown) => value is T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return initialValue

    const parsed: unknown = JSON.parse(raw)

    return isValid(parsed) ? parsed : initialValue
  } catch {
    // нет доступа к localStorage или в нём не JSON
    return initialValue
  }
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  isValid: (value: unknown) => value is T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => readValue(key, initialValue, isValid))

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // не удалось сохранить: работаем без localStorage
    }
  }, [key, value])

  return [value, setValue]
}