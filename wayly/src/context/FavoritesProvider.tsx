import type { ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { isStringArray } from '../utils/isStringArray'
import { FavoritesContext } from './favoritesContext'

const FAVORITES_KEY = 'wayly-favorites'

type FavoritesProviderProps = {
  children: ReactNode
}

function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    FAVORITES_KEY,
    [],
    isStringArray,
  )

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  return <FavoritesContext value={{ favorites, toggleFavorite }}>{children}</FavoritesContext>
}

export default FavoritesProvider