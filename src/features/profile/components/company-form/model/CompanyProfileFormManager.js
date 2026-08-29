import CompanyProfile from '../../../model/data/CompanyProfile'
import CompanyProfileFormState from './CompanyProfileFormState'
import { createErrorState } from '../../../../../shared/lib/errorState'

const EDITABLE_FIELDS = new Set([
  'name',
  'fullName',
  'inn',
  'kpp',
  'ogrn',
  'email',
  'phone',
  'address',
  'contactName',
  'website',
  'comment',
])

function copyProfileValues(target, source) {
  target.id = source.id

  target.name = source.name
  target.fullName = source.fullName

  target.inn = source.inn
  target.kpp = source.kpp
  target.ogrn = source.ogrn

  target.email = source.email
  target.phone = source.phone
  target.address = source.address
  target.contactName = source.contactName
  target.website = source.website
  target.comment = source.comment
}

export default class CompanyProfileFormManager {
  constructor(profile) {
    this.state = new CompanyProfileFormState(profile)

    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    const profile = this.state.profile

    return {
      profile: {
        id: profile.id,

        name: profile.name,
        fullName: profile.fullName,

        inn: profile.inn,
        kpp: profile.kpp,
        ogrn: profile.ogrn,

        email: profile.email,
        phone: profile.phone,
        address: profile.address,
        contactName: profile.contactName,
        website: profile.website,
        comment: profile.comment,
      },

      isLoading: this.state.isLoading,
      isSaving: this.state.isSaving,
      error: this.state.error,
    }
  }

  subscribe(listener) {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  getState() {
    return this.snapshot
  }

  getProfile() {
    return this.state.profile
  }

  commit() {
    this.snapshot = this.createSnapshot()
    this.listeners.forEach((listener) => listener())
  }

  setField(field, value) {
    if (!EDITABLE_FIELDS.has(field)) {
      throw new Error(`Company field cannot be changed: ${field}`)
    }

    this.state.profile[field] = typeof value === 'string' ? value : ''

    this.state.error = null
    this.commit()
  }

  startLoading() {
    this.state.isLoading = true
    this.state.error = null
    this.commit()
  }

  finishLoading(profile) {
    if (!(profile instanceof CompanyProfile)) {
      throw new Error('Profile must be a CompanyProfile.')
    }

    copyProfileValues(this.state.profile, profile)

    this.state.isLoading = false
    this.state.error = null
    this.commit()
  }

  failLoading(error, fallbackCode = 'load') {
    this.state.isLoading = false
    this.state.error = createErrorState(error, fallbackCode)
    this.commit()
  }

  startSaving() {
    this.state.isSaving = true
    this.state.error = null
    this.commit()
  }

  finishSaving(profile) {
    if (!(profile instanceof CompanyProfile)) {
      throw new Error('Profile must be a CompanyProfile.')
    }

    copyProfileValues(this.state.profile, profile)

    this.state.isSaving = false
    this.state.error = null
    this.commit()
  }

  failSaving() {
    this.state.isSaving = false
    this.commit()
  }
}
