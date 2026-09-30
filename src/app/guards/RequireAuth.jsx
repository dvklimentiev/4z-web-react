import SessionGuard from './SessionGuard'

export default function RequireAuth() {
  return <SessionGuard mode="user" />
}
