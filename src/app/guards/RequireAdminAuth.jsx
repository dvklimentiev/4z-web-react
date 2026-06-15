import { Navigate, Outlet } from 'react-router-dom'
import { isAdminAuthenticated } from '../../features/auth/model/authStorage'

export default function RequireAdminAuth() {
  if (!isAdminAuthenticated()) {
    return <Navigate to="/auth" replace />
  }

  return <Outlet />
}
