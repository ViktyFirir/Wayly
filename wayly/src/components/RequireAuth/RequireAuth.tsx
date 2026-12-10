import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../../hooks/useAuth'

function RequireAuth() {
  const { user } = useAuth()

  return user === null ? <Navigate to="/login" replace /> : <Outlet />
}

export default RequireAuth