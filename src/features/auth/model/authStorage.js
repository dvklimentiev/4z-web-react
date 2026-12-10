import { clearConnectionAuthentication } from './authConnection'

const AUTH_STORAGE_KEY = '4z-auth'
const ACCOUNTS_STORAGE_KEY = '4z-accounts'
const ADMIN_AUTH_STORAGE_KEY = '4z-admin-auth'
const ADMIN_ACCOUNTS_STORAGE_KEY = '4z-admin-accounts'

export function saveAdminAuthData(authData) {
  localStorage.setItem(ADMIN_AUTH_STORAGE_KEY, JSON.stringify(authData))
}

export function getAdminAuthData() {
  const value = localStorage.getItem(ADMIN_AUTH_STORAGE_KEY)

  if (!value) {
    return null
  }

  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

export function clearAdminAuthData() {
  clearConnectionAuthentication()
  localStorage.removeItem(ADMIN_AUTH_STORAGE_KEY)
}

export function isAdminAuthenticated() {
  return Boolean(getAdminAuthData())
}

export function getLocalAdminAccounts() {
  const value = localStorage.getItem(ADMIN_ACCOUNTS_STORAGE_KEY)

  if (!value) {
    return []
  }

  try {
    return JSON.parse(value)
  } catch {
    return []
  }
}

export function saveLocalAdminAccount(account) {
  const accounts = getLocalAdminAccounts()
  const nextAccounts = accounts.filter((item) => item.login !== account.login)

  nextAccounts.unshift({
    ...account,
    time: Date.now(),
  })

  localStorage.setItem(ADMIN_ACCOUNTS_STORAGE_KEY, JSON.stringify(nextAccounts))
}

export function saveAuthData(authData) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData))
}

export function getAuthData() {
  const value = localStorage.getItem(AUTH_STORAGE_KEY)

  if (!value) {
    return null
  }

  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

export function clearAuthData() {
  clearConnectionAuthentication()
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

export function getLocalAccounts() {
  const value = localStorage.getItem(ACCOUNTS_STORAGE_KEY)

  if (!value) {
    return []
  }

  try {
    return JSON.parse(value)
  } catch {
    return []
  }
}

export function saveLocalAccount(account) {
  const accounts = getLocalAccounts()
  const nextAccounts = accounts.filter((item) => item.login !== account.login)

  nextAccounts.unshift({
    ...account,
    time: Date.now(),
  })

  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(nextAccounts))
}

export function markLocalAccountLoggedOut(login) {
  const accounts = getLocalAccounts().map((item) =>
    item.login === login ? { ...item, isLogin: false } : item,
  )

  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts))
}

export function isAuthenticated() {
  return Boolean(getAuthData())
}

export function markLocalAdminAccountLoggedOut(login) {
  const accounts = getLocalAdminAccounts().map((item) =>
    item.login === login ? { ...item, isLogin: false } : item,
  )

  localStorage.setItem(ADMIN_ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts))
}

export function removeLocalAccount(login, mode = 'user') {
  const isAdmin = mode === 'admin'
  const key = isAdmin ? ADMIN_ACCOUNTS_STORAGE_KEY : ACCOUNTS_STORAGE_KEY

  const accounts = isAdmin ? getLocalAdminAccounts() : getLocalAccounts()

  const nextAccounts = accounts.filter((account) => account.login !== login)

  localStorage.setItem(key, JSON.stringify(nextAccounts))
  return nextAccounts
}
