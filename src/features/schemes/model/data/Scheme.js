export default class Scheme {
  constructor() {
    this.id = null
    this.parent = null
    this.unit = null

    this.name = ''
    this.description = ''

    this.author = null
    this.authorName = ''
    this.authorEmail = ''
    this.authorJob = ''

    this.createdAt = null
    this.updatedAt = null

    this.data = { nodes: [] }
    this.proxy = {}

    this.netstate = null
    this.tabs = null
    this.href = ''
    this.title = ''

    Object.seal(this)
  }

  get profile() {
    return {
      name: this.name,
      description: this.description,
    }
  }

  get create() {
    return this.createdAt
  }

  get update() {
    return this.updatedAt
  }

  get author_name() {
    return this.authorName
  }

  get author_email() {
    return this.authorEmail
  }

  get author_job() {
    return this.authorJob
  }
}
