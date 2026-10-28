import CompanyProfile from '../../../model/data/CompanyProfile'

function cloneProfile(source) {
  if (!(source instanceof CompanyProfile)) {
    throw new Error('Profile must be a CompanyProfile.')
  }

  const profile = new CompanyProfile()

  profile.id = source.id

  profile.name = source.name
  profile.fullName = source.fullName

  profile.inn = source.inn
  profile.kpp = source.kpp
  profile.ogrn = source.ogrn

  profile.email = source.email
  profile.phone = source.phone
  profile.address = source.address
  profile.contactName = source.contactName
  profile.website = source.website
  profile.comment = source.comment

  return profile
}

export default class CompanyProfileFormState {
  constructor(profile) {
    this.profile = cloneProfile(profile)

    this.isLoading = true
    this.isSaving = false
    this.error = null

    Object.seal(this)
  }
}
