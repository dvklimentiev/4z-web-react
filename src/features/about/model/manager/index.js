import LicenseJSONDecoder from '../coder/LicenseJSONDecoder'
import LicensesFilterJSONEncoder from '../coder/LicensesFilterJSONEncoder'
import LicensesFilter from '../filter/LicensesFilter'

function toArray(data) {
  return Array.isArray(data) ? data : Object.values(data || {})
}

function normalizeType(value) {
  if (typeof value !== 'string') {
    return null
  }

  const type = value.trim().toUpperCase()

  return type || null
}

function isCurrentLicense(license) {
  return license.daysRemaining > 0 || license.state !== 1
}

export default class AboutManager {
  constructor(remoteAPI) {
    if (!remoteAPI || typeof remoteAPI.getLicenses !== 'function') {
      throw new Error('Invalid about remote API.')
    }

    this.remoteAPI = remoteAPI
  }

  getCurrentLicenses(unitId) {
    const filter = new LicensesFilter({
      unitId,
      type: 'PROF',
      currentOnly: true,
    })

    return this.find(filter)
  }

  async find(filter) {
    if (!(filter instanceof LicensesFilter)) {
      throw new Error('Filter must be a LicensesFilter.')
    }

    const unitId = Number(filter.unitId)

    if (!Number.isFinite(unitId) || unitId <= 0) {
      throw new Error('Invalid unit id.')
    }

    const request = LicensesFilterJSONEncoder.default(filter)
    const data = await this.remoteAPI.getLicenses(request)

    let licenses = toArray(data).map((item) => LicenseJSONDecoder.parse(item))

    const type = normalizeType(filter.type)

    if (type) {
      licenses = licenses.filter((license) => license.type === type)
    }

    if (filter.currentOnly === true) {
      licenses = licenses.filter(isCurrentLicense)
    }

    return licenses
  }
}
