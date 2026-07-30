import { loginUser } from '../api/authApi'
import { loginAdmin } from '../api/adminAuthApi'
import {
  clearAuthData,
  clearAdminAuthData,
  getAuthData,
  getAdminAuthData,
  getLocalAccounts,
  getLocalAdminAccounts,
  saveAuthData,
  saveAdminAuthData,
} from './authStorage'

let userRestorePromise = null
let adminRestorePromise = null

export function restoreUserSession() {
  if (!userRestorePromise) {
    userRestorePromise = restoreUserSessionOnce().finally(() => {
      userRestorePromise = null
    })
  }

  return userRestorePromise
}

async function restoreUserSessionOnce() {
  const authData = getAuthData()

  if (!authData?.login) {
    return false
  }

  const AUTH_RESTORE_GRACE_PERIOD = 3000

  if (
    authData.authenticatedAt &&
    Date.now() - authData.authenticatedAt < AUTH_RESTORE_GRACE_PERIOD
  ) {
    return true
  }

  const account = getLocalAccounts().find(
    (item) => item.login === authData.login,
  )

  if (!account?.password) {
    clearAuthData()
    return false
  }

  try {
    const nextAuthData = await loginUser({
      login: account.login,
      password: account.password,
    })

    saveAuthData({
      login: account.login,
      user: nextAuthData.user,
      unit: nextAuthData.unit,
      license: nextAuthData.license,
      raw: nextAuthData,
    })

    return true
  } catch (error) {
    console.error('restoreUserSession failed:', error)
    clearAuthData()
    return false
  }
}

export function restoreAdminSession() {
  if (!adminRestorePromise) {
    adminRestorePromise = restoreAdminSessionOnce().finally(() => {
      adminRestorePromise = null
    })
  }

  return adminRestorePromise
}

async function restoreAdminSessionOnce() {
  const authData = getAdminAuthData()

  if (!authData?.login) {
    return false
  }

  const AUTH_RESTORE_GRACE_PERIOD = 3000

  if (
    authData.authenticatedAt &&
    Date.now() - authData.authenticatedAt < AUTH_RESTORE_GRACE_PERIOD
  ) {
    return true
  }

  const account = getLocalAdminAccounts().find(
    (item) => item.login === authData.login,
  )

  if (!account?.password) {
    clearAdminAuthData()
    return false
  }

  try {
    const nextAuthData = await loginAdmin({
      login: account.login,
      password: account.password,
    })

    saveAdminAuthData({
      login: account.login,
      user: nextAuthData.user,
      unit: nextAuthData.unit,
      license: nextAuthData.license,
      raw: nextAuthData,
    })

    return true
  } catch (error) {
    console.error('restoreAdminSession failed:', error)
    clearAdminAuthData()
    return false
  }
}
