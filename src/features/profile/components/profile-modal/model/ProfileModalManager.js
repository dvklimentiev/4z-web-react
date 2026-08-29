import ProfileModalState from './ProfileModalState'

const TABS = new Set(['user', 'company'])

export default class ProfileModalManager {
  constructor(userProfile) {
    this.state = new ProfileModalState(userProfile)

    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      activeTab: this.state.activeTab,
      isAdmin: this.state.isAdmin,

      result: this.state.result ? { ...this.state.result } : null,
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

  commit() {
    this.snapshot = this.createSnapshot()
    this.listeners.forEach((listener) => listener())
  }

  setActiveTab(tab) {
    if (!TABS.has(tab)) {
      throw new Error(`Unknown profile tab: ${tab}`)
    }

    if (tab === 'company' && !this.state.isAdmin) {
      throw new Error('Company profile is not available.')
    }

    this.state.activeTab = tab
    this.commit()
  }

  showResult(result) {
    if (!result || !['success', 'error'].includes(result.type)) {
      throw new Error('Invalid profile result.')
    }

    this.state.result = {
      type: result.type,

      code: typeof result.code === 'string' ? result.code : '',

      message: typeof result.message === 'string' ? result.message : '',
    }
    this.commit()
  }

  clearResult() {
    this.state.result = null
    this.commit()
  }
}
