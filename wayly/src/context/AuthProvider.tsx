import type { ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Account, Session } from '../types'
import { isAccountList } from '../utils/isAccount'
import { isSessionOrNull } from '../utils/isSession'
import { AuthContext } from './authContext'

const USER_KEY = 'wayly-user'
const ACCOUNTS_KEY = 'wayly-accounts'

type AuthProviderProps = {
  children: ReactNode
}

function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useLocalStorage<Session | null>(USER_KEY, null, isSessionOrNull)
  const [accounts, setAccounts] = useLocalStorage<Account[]>(ACCOUNTS_KEY, [], isAccountList)

  const findAccount = (email: string) =>
    accounts.find((account) => account.email === email.toLowerCase())

  const login = (session: Session) => setUser(session)

  const register = (account: Account) => {
    setAccounts((prev) => [...prev, account])
    setUser({ email: account.email, name: account.name })
  }

  const logout = () => setUser(null)

  return (
    <AuthContext value={{ user, findAccount, login, register, logout }}>{children}</AuthContext>
  )
}

export default AuthProvider