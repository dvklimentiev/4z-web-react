function normalizeBoolean(value) {
  if (typeof value === 'boolean') {
    return value
  }

  if (typeof value === 'string') {
    return ['1', 'true'].includes(value.trim().toLowerCase())
  }

  return Number(value) === 1
}

export function getUserRoles(user) {
  const roles = Array.isArray(user?.roles)
    ? user.roles
    : String(user?.roles ?? '').split(',')

  return [
    ...new Set(
      roles.map((role) => String(role).trim().toLowerCase()).filter(Boolean),
    ),
  ]
}

export function hasUserRole(user, role) {
  const normalizedRole = String(role).trim().toLowerCase()

  return getUserRoles(user).includes(normalizedRole)
}

export function isAdminUser(user) {
  return (
    normalizeBoolean(user?.admin) ||
    hasUserRole(user, 'admin') ||
    hasUserRole(user, 'super')
  )
}
