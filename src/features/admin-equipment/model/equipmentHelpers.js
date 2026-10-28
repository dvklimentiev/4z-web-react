export function createAdminEquipmentErrorResult(code, message = '') {
  return {
    code,
    message,
  }
}

function getRoles(user) {
  if (Array.isArray(user?.roles)) {
    return user.roles
  }

  return String(user?.roles || '')
    .split(',')
    .map((role) => role.trim())
    .filter(Boolean)
}

export function isSuperAdmin(user) {
  return getRoles(user).includes('super')
}

export function getUnitId(authData) {
  return authData?.unit?.id ?? authData?.unit?.wuid ?? authData?.user?.unit
}

export function getEquipmentUnitId(equipment) {
  return (
    equipment?.unit ??
    equipment?.unit_id ??
    equipment?.unitId ??
    equipment?.units ??
    equipment?.units_id ??
    equipment?.wuid ??
    null
  )
}

export function mergeEquipmentDetail(listItem, detail) {
  return {
    ...detail,
    unit: getEquipmentUnitId(detail) ?? getEquipmentUnitId(listItem),
    units_name: detail?.units_name ?? listItem?.units_name,
  }
}

export function getEquipmentId(item) {
  return item?.id
}

export function getUserId(user) {
  return user?.uId ?? user?.id ?? user?.user
}

export function getPermissionUserId(item) {
  return (
    item?.uId ?? item?.user ?? item?.user_id ?? item?.userid ?? item?.userId
  )
}

export function getSensorId(sensor) {
  return sensor?.id ?? sensor?.sensor ?? sensor?.sensor_id ?? sensor?.sensorId
}

export function normalizePermission(permission, users) {
  const explicitUserId = getPermissionUserId(permission)

  const matchedUser = users.find((user) => {
    const userId = getUserId(user)

    return (
      String(userId) === String(explicitUserId) ||
      String(userId) === String(permission?.id) ||
      (!!permission?.email && user.email === permission.email) ||
      (!!permission?.phone && user.phone === permission.phone)
    )
  })

  const userId = explicitUserId ?? getUserId(matchedUser)

  return {
    ...matchedUser,
    ...permission,
    uId: userId,
  }
}

export function isBlocked(item) {
  return !Number(item?.enable)
}

export function isActivated(item) {
  return Number(item?.permission) > 0 || Number(item?.owner) > 0
}
