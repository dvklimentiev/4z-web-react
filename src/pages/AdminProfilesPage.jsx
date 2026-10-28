import { useNavigate, useOutletContext } from 'react-router-dom'
import { ProfileModal } from '../features/profile'
import {
  getAdminAuthData,
  getLocalAdminAccounts,
  saveAdminAuthData,
  saveLocalAdminAccount,
} from '../features/auth/model/authStorage'
import useAccessDirectories from '../features/access/viewmodel/useAccessDirectories'
import { useTranslation } from '../shared/lib/localization'
import './adminProfilesPage.css'

export default function AdminProfilesPage() {
  const { t } = useTranslation()
  const directories = useAccessDirectories()
  const navigate = useNavigate()
  const outletContext = useOutletContext()
  const authData = outletContext?.authData ?? getAdminAuthData()
  const setAuthData = outletContext?.setAuthData

  function persistAuthData(nextAuthData) {
    saveAdminAuthData(nextAuthData)
    setAuthData?.(nextAuthData)
  }

  function handleUserChange(changes) {
    const nextUser = {
      ...authData?.user,
      ...changes,
    }

    const nextAuthData = {
      ...authData,
      user: nextUser,
      raw: authData?.raw
        ? {
            ...authData.raw,
            user: nextUser,
          }
        : authData?.raw,
    }

    persistAuthData(nextAuthData)
    Promise.allSettled([directories.reload('users')])

    const localAccount = getLocalAdminAccounts().find(
      (account) => account.login === authData?.login,
    )

    if (localAccount) {
      saveLocalAdminAccount({
        ...localAccount,
        name: nextUser.name,
        avatar: nextUser.avatar,
        isLogin: true,
      })
    }
  }

  function handleUnitChange(changes) {
    const nextUnit = {
      ...authData?.unit,
      ...changes,
    }

    const nextAuthData = {
      ...authData,
      unit: nextUnit,
      raw: authData?.raw
        ? {
            ...authData.raw,
            unit: nextUnit,
          }
        : authData?.raw,
    }

    persistAuthData(nextAuthData)
  }

  if (!authData?.user) {
    return (
      <div className="p-8">{t('profile.user.errors.adminDataMissing')}</div>
    )
  }

  return (
    <section className="admin-profile-page">
      <header className="admin-profile-page__header">
        <h1>{t('navigation.admin.profile')}</h1>
        <p>{t('profile.page.description')}</p>
      </header>

      <div className="admin-profile-page__card">
        <ProfileModal
          variant="page"
          user={authData.user}
          unit={authData.unit ?? authData.user?.unit}
          onClose={() => navigate('/admin')}
          onUserChange={handleUserChange}
          onUnitChange={handleUnitChange}
        />
      </div>
    </section>
  )
}
