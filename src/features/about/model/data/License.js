export default class License {
  constructor() {
    this.id = null
    this.name = ''
    this.type = null
    this.state = null

    this.createdAt = null
    this.expiresAt = null
    this.daysRemaining = null

    Object.seal(this)
  }

  get isProfessional() {
    return this.type === 'PROF'
  }
}
