export default class ProfileModalPresenter {
  constructor({ manager } = {}) {
    if (
      !manager ||
      typeof manager.setActiveTab !== 'function' ||
      typeof manager.showResult !== 'function' ||
      typeof manager.clearResult !== 'function'
    ) {
      throw new Error('Invalid profile modal manager.')
    }

    this.manager = manager
  }

  selectUserTab() {
    this.manager.setActiveTab('user')
  }

  selectCompanyTab() {
    this.manager.setActiveTab('company')
  }

  showResult(result) {
    this.manager.showResult(result)
  }

  closeResult() {
    this.manager.clearResult()
  }
}
