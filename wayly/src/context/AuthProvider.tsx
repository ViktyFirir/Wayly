import type { ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Session } from '../types'
import { isSessionOrNull } from '../utils/isSession'
import { AuthContext } from './authContext'

const USER_KEY = 'wayly-user'

type AuthProviderProps = {
  children: ReactNode
}

function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useLocalStorage<Session | null>(USER_KEY, null, isSessionOrNull)

  const login = (email: string) => setUser({ email })
  const logout = () => setUser(null)

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>
}

export default AuthProvider