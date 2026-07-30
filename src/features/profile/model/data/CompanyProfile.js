export default class CompanyProfile {
  constructor() {
    this.id = null

    this.name = ''
    this.fullName = ''

    this.inn = ''
    this.kpp = ''
    this.ogrn = ''

    this.email = ''
    this.phone = ''
    this.address = ''
    this.contactName = ''
    this.website = ''
    this.comment = ''

    Object.seal(this)
  }
}
