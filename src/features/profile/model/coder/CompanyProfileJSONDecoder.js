import CompanyProfile from '../data/CompanyProfile'

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

function textOrEmpty(value) {
  if (value === null || value === undefined) {
    return ''
  }

  return String(value)
}

export default class CompanyProfileJSONDecoder {
  static parse(data) {
    const profile = new CompanyProfile()

    const id =
      typeof data === 'number' || typeof data === 'string'
        ? data
        : data?.id ?? data?.wuid

    profile.id = numberOrNull(id)

    profile.name = textOrEmpty(data?.name)

    profile.fullName = textOrEmpty(data?.fullname ?? data?.fullName)

    profile.inn = textOrEmpty(data?.inn)
    profile.kpp = textOrEmpty(data?.kpp)
    profile.ogrn = textOrEmpty(data?.ogrn)

    profile.email = textOrEmpty(data?.email)

    profile.phone = textOrEmpty(data?.phone1 ?? data?.phone)

    profile.address = textOrEmpty(data?.realaddress ?? data?.address)

    profile.contactName = textOrEmpty(data?.contact_name ?? data?.contactName)

    profile.website = textOrEmpty(data?.web ?? data?.website)

    profile.comment = textOrEmpty(data?.comment)

    return profile
  }
}
