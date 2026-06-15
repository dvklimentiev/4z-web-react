import { Navigate, Outlet } from 'react-router-dom'
import { isAuthenticated } from '../../features/auth/model/authStorage'

export default function RequireAuth() {
  if (!isAuthenticated()) {
    return <Navigate to="/auth" replace />
  }

  return <Outlet />
}
