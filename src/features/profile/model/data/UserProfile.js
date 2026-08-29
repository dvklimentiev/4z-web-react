import { isAdminUser } from '../../../../shared/lib/access'

export default class UserProfile {
  constructor() {
    this.id = null

    this.name = ''
    this.job = ''
    this.email = ''
    this.phone = ''
    this.avatar = ''

    this.roles = []
    this.admin = false

    Object.seal(this)
  }

  get isAdmin() {
    return isAdminUser(this)
  }
}
