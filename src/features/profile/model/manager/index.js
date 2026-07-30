import CompanyProfileJSONDecoder from '../coder/CompanyProfileJSONDecoder'
import CompanyProfileJSONEncoder from '../coder/CompanyProfileJSONEncoder'
import UserProfileJSONEncoder from '../coder/UserProfileJSONEncoder'
import CompanyProfile from '../data/CompanyProfile'
import UserProfile from '../data/UserProfile'

function getRequiredId(value, entityName) {
  const id = Number(value)

  if (!Number.isFinite(id) || id <= 0) {
    throw new Error(`Invalid ${entityName} id.`)
  }

  return id
}

function assertRequestSucceeded(result, message) {
  if (result?.state === false) {
    throw new Error(result?.message || message)
  }
}

function getChangedAttributes(current, saved) {
  return Object.fromEntries(
    Object.entries(current).filter(([field, value]) => value !== saved[field]),
  )
}

function getSingleRecord(data) {
  if (Array.isArray(data)) {
    return data[0] ?? null
  }

  if (!data || typeof data !== 'object') {
    return null
  }

  if ('id' in data || 'wuid' in data || 'name' in data) {
    return data
  }

  return Object.values(data)[0] ?? null
}

export default class ProfileManager {
  constructor(remoteAPI) {
    if (
      !remoteAPI ||
      typeof remoteAPI.updateUser !== 'function' ||
      typeof remoteAPI.changePassword !== 'function' ||
      typeof remoteAPI.getCompany !== 'function' ||
      typeof remoteAPI.updateCompany !== 'function'
    ) {
      throw new Error('Invalid profile remote API.')
    }

    this.remoteAPI = remoteAPI
  }

  async updateUser(profile, savedProfile) {
    if (!(profile instanceof UserProfile)) {
      throw new Error('Profile must be a UserProfile.')
    }

    if (!(savedProfile instanceof UserProfile)) {
      throw new Error('Saved profile must be a UserProfile.')
    }

    const userId = getRequiredId(profile.id, 'user')

    const currentAttributes = UserProfileJSONEncoder.default(profile)

    const savedAttributes = UserProfileJSONEncoder.default(savedProfile)

    const changes = getChangedAttributes(currentAttributes, savedAttributes)

    if (!Object.keys(changes).length) {
      return profile
    }

    const result = await this.remoteAPI.updateUser(userId, changes)

    assertRequestSucceeded(result, 'Сервер не сохранил изменения профиля.')

    return profile
  }

  async changePassword(userId, password) {
    const id = getRequiredId(userId, 'user')

    if (typeof password !== 'string' || !password) {
      throw new Error('Введите новый пароль.')
    }

    const result = await this.remoteAPI.changePassword(id, password)

    assertRequestSucceeded(result, 'Пароль не был изменён.')

    return true
  }

  async getCompany(companyId) {
    const id = getRequiredId(companyId, 'company')
    const data = await this.remoteAPI.getCompany(id)
    const record = getSingleRecord(data)

    if (!record) {
      throw new Error('Профиль организации не найден.')
    }

    return CompanyProfileJSONDecoder.parse(record)
  }

  async updateCompany(profile) {
    if (!(profile instanceof CompanyProfile)) {
      throw new Error('Profile must be a CompanyProfile.')
    }

    const companyId = getRequiredId(profile.id, 'company')

    if (!profile.name.trim()) {
      throw new Error('Введите наименование организации.')
    }

    const attributes = CompanyProfileJSONEncoder.default(profile)

    const result = await this.remoteAPI.updateCompany(companyId, attributes)

    assertRequestSucceeded(result, 'Сервер не сохранил изменения организации.')

    const savedProfile = await this.getCompany(companyId)

    const savedAttributes = CompanyProfileJSONEncoder.default(savedProfile)

    const isSaved = Object.entries(attributes).every(
      ([field, value]) =>
        String(savedAttributes[field] ?? '') === String(value ?? ''),
    )

    if (!isSaved) {
      throw new Error('Сервер принял запрос, но не сохранил изменения.')
    }

    return savedProfile
  }
}
