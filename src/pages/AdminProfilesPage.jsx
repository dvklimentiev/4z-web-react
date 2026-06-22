import { useNavigate, useOutletContext } from 'react-router-dom'
import ProfileModal from '../features/profile/ui/ProfileModal'
import {
  getAdminAuthData,
  getLocalAdminAccounts,
  saveAdminAuthData,
  saveLocalAdminAccount,
} from '../features/auth/model/authStorage'

export default function AdminProfilesPage() {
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
    return <div className="p-8">Не найдены данные администратора</div>
  }

  return (
    <ProfileModal
      user={authData.user}
      unit={authData.unit ?? authData.user?.unit}
      onClose={() => navigate('/admin')}
      onUserChange={handleUserChange}
      onUnitChange={handleUnitChange}
    />
  )
}
