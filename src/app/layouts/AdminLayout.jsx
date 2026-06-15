import { Outlet } from 'react-router-dom'
import AdminSidebar from '../../widgets/admin-sidebar/AdminSidebar'

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <AdminSidebar />

      <main className="min-h-screen pl-[260px]">
        <Outlet />
      </main>
    </div>
  )
}
