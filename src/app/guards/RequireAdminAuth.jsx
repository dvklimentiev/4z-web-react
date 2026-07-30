import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Loader from '../../shared/ui/loader/Loader'
import { restoreAdminSession } from '../../features/auth/model/authSession'

export default function RequireAdminAuth() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    let isMounted = true

    restoreAdminSession().then((isRestored) => {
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
