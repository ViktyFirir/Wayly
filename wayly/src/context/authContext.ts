import { createContext } from 'react'
import type { Account, Session } from '../types'

export type AuthContextValue = {
  user: Session | null
  findAccount: (email: string) => Account | undefined
  login: (session: Session) => void
  /** сохраняет аккаунт и сразу входит в него */
  register: (account: Account) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)