import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Loader from '../../shared/ui/loader/Loader'
import { restoreUserSession } from '../../features/auth/model/authSession'

export default function RequireAuth() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    let isMounted = true

    restoreUserSession().then((isRestored) => {
      if (!isMounted) {
        return
      }

      setStatus(isRestored ? 'authenticated' : 'guest')
    })

    return () => {
      isMounted = false
    }
  }, [])

  if (status === 'checking') {
    return <Loader />
  }

  if (status === 'guest') {
    return <Navigate to="/auth" replace />
  }

  return <Outlet />
}
