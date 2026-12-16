import { createContext } from 'react'
import type { Session } from '../types'

export type AuthContextValue = {
  user: Session | null
  login: (email: string) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)