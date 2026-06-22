import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from '../../widgets/admin-sidebar/AdminSidebar'
import { getAdminAuthData } from '../../features/auth/model/authStorage'

export default function AdminLayout() {
  const [authData, setAuthData] = useState(() => getAdminAuthData())

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <AdminSidebar authData={authData} />

      <main className="min-h-screen pl-[260px]">
        <Outlet context={{ authData, setAuthData }} />
      </main>
    </div>
  )
}
