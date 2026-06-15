import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import AuthLayout from './layouts/AuthLayout'
import RequireAuth from './guards/RequireAuth'

import AuthPage from '../pages/AuthPage'
import DashboardPage from '../pages/DashboardPage'
import SchemesPage from '../pages/SchemesPage'
import ArchivePage from '../pages/ArchivePage'
import UsersPage from '../pages/UsersPage'
import SettingsPage from '../pages/SettingsPage'
import EquipmentsPage from '../pages/EquipmentsPage'

import RequireAdminAuth from './guards/RequireAdminAuth'
import AdminDashboardPage from '../pages/AdminDashboardPage'
import AdminLayout from './layouts/AdminLayout'

export const router = createBrowserRouter([
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <AuthPage />,
      },
    ],
  },

  {
    element: <RequireAdminAuth />,
    children: [
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <AdminDashboardPage />,
          },
        ],
      },
    ],
  },

  {
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/dashboard" replace />,
          },
          {
            path: 'dashboard',
            element: <DashboardPage />,
          },
          {
            path: 'equipments',
            element: <EquipmentsPage />,
          },
          {
            path: 'schemes',
            element: <SchemesPage />,
          },
          {
            path: 'archive',
            element: <ArchivePage />,
          },
          {
            path: 'users',
            element: <UsersPage />,
          },
          {
            path: 'settings',
            element: <SettingsPage />,
          },
        ],
      },
    ],
  },
])
