import CompanyProfile from '../data/CompanyProfile'

export default class CompanyProfileJSONEncoder {
  static default(profile) {
    if (!(profile instanceof CompanyProfile)) {
      throw new Error('Profile must be a CompanyProfile.')
    }

    return {
      name: profile.name.trim(),
      fullname: profile.fullName.trim(),

      inn: profile.inn.trim(),
      kpp: profile.kpp.trim(),
      ogrn: profile.ogrn.trim(),

      email: profile.email.trim(),
      phone1: profile.phone.trim(),
      realaddress: profile.address.trim(),
      contact_name: profile.contactName.trim(),
      web: profile.website.trim(),
      comment: profile.comment.trim(),
    }
  }
}
