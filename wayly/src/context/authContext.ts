import { createContext } from 'react'
import type { User } from '../types'

export type AuthContextValue = {
  user: User | null
  login: (email: string) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)