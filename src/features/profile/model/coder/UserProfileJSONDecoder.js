import UserProfile from '../data/UserProfile'

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

function textOrEmpty(value) {
  return typeof value === 'string' ? value : ''
}

function normalizeRoles(value) {
  const roles = Array.isArray(value) ? value : String(value ?? '').split(',')

  return [...new Set(roles.map((role) => String(role).trim()).filter(Boolean))]
}

function normalizeBoolean(value) {
  if (typeof value === 'boolean') {
    return value
  }

  if (typeof value === 'string') {
    return ['1', 'true'].includes(value.trim().toLowerCase())
  }

  return Number(value) === 1
}

export default class UserProfileJSONDecoder {
  static parse(data) {
    const profile = new UserProfile()

    profile.id = numberOrNull(data?.id ?? data?.uId)

    profile.name = textOrEmpty(data?.name)
    profile.job = textOrEmpty(data?.job)
    profile.email = textOrEmpty(data?.email)
    profile.phone = textOrEmpty(data?.phone)
    profile.avatar = textOrEmpty(data?.avatar)

    profile.roles = normalizeRoles(data?.roles)
    profile.admin = normalizeBoolean(data?.admin)

    return profile
  }
}
