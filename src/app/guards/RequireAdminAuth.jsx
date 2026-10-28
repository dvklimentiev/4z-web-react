import SessionGuard from './SessionGuard'

export default function RequireAdminAuth() {
  return <SessionGuard mode="admin" />
}
