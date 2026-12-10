import { useContext } from 'react'
import { FavoritesContext, type FavoritesContextValue } from '../context/favoritesContext'

export function useFavorites(): FavoritesContextValue {
  const value = useContext(FavoritesContext)

  if (value === null) {
    throw new Error('useFavorites нужно вызывать внутри FavoritesProvider')
  }

  return value
}