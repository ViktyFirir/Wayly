import { createContext } from 'react'

export type FavoritesContextValue = {
  favorites: string[]
  toggleFavorite: (id: string) => void
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null)