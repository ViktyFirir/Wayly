import type { ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { User } from '../types'
import { isUserOrNull } from '../utils/isUser'
import { AuthContext } from './authContext'

const USER_KEY = 'wayly-user'

type AuthProviderProps = {
  children: ReactNode
}

function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useLocalStorage<User | null>(USER_KEY, null, isUserOrNull)

  const login = (email: string) => setUser({ email })
  const logout = () => setUser(null)

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>
}

export default AuthProvider