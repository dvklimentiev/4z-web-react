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
import AboutPage from '../pages/AboutPage'
import FilesPage from '../pages/FilesPage'

// import WebRtcCallerPage from '../pages/WebRtcCallerPage'
// import WebRtcCalleePage from '../pages/WebRtcCalleePage'

import RequireAdminAuth from './guards/RequireAdminAuth'
import AdminDashboardPage from '../pages/AdminDashboardPage'
import AdminLayout from './layouts/AdminLayout'
import AdminProfilesPage from '../pages/AdminProfilesPage'
import AdminUsersPage from '../pages/AdminUsersPage'
import AdminEquipmentPage from '../pages/AdminEquipmentPage'
import AdminSettingsPage from '../pages/AdminSettingsPage'
import AdminSecurityLogPage from '../pages/AdminSecurityLogPage'
import AdminOrganizationsPage from '../pages/AdminOrganizationsPage'
import AdminSensorsPage from '../pages/AdminSensorsPage'
import AdminRolesPage from '../pages/AdminRolesPage'
import AdminRoleDetailsPage from '../pages/AdminRoleDetailsPage'

import NotFoundPage from '../pages/NotFoundPage'

export const router = createBrowserRouter([
  // {
  //   path: '/webrtc-demo',
  //   element: <Navigate to="/webrtc-demo/callee" replace />,
  // },
  // {
  //   path: '/webrtc-demo/caller',
  //   element: <WebRtcCallerPage />,
  // },
  // {
  //   path: '/webrtc-demo/callee',
  //   element: <WebRtcCalleePage />,
  // },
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
          {
            path: 'profiles',
            element: <AdminProfilesPage />,
          },
          {
            path: 'users',
            element: <AdminUsersPage />,
          },
          {
            path: 'roles',
            element: <AdminRolesPage />,
          },
          {
            path: 'roles/:roleId',
            element: <AdminRoleDetailsPage />,
          },
          {
            path: 'equipment',
            element: <AdminEquipmentPage />,
          },
          {
            path: 'equipment/:equipmentId',
            element: <AdminEquipmentPage />,
          },
          {
            path: 'settings',
            element: <AdminSettingsPage />,
          },
          {
            path: 'security-log',
            element: <AdminSecurityLogPage />,
          },
          {
            path: 'organizations',
            element: <AdminOrganizationsPage />,
          },
          {
            path: 'sensors',
            element: <AdminSensorsPage />,
          },
          {
            path: 'sensors/:sensorId',
            element: <AdminSensorsPage />,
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
            element: <DashboardPage />,
          },
          {
            path: 'dashboard',
            element: <Navigate to="/" replace />,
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
            path: 'schemes/:schemeId',
            element: <SchemesPage />,
          },
          {
            path: 'archive',
            element: <ArchivePage />,
          },
          {
            path: 'files',
            element: <FilesPage />,
          },
          {
            path: 'users',
            element: <UsersPage />,
          },
          {
            path: 'settings',
            element: <SettingsPage />,
          },
          {
            path: 'about',
            element: <AboutPage />,
          },
        ],
      },
    ],
  },

  {
    path: '*',
    element: <NotFoundPage />,
  },
])
