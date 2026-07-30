import EquipmentDetailState from './EquipmentDetailState'

export default class EquipmentDetailManager {
  constructor() {
    this.state = new EquipmentDetailState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      activeTab: this.state.activeTab,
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

  notify() {
    this.listeners.forEach((listener) => listener())
  }

  commit() {
    this.snapshot = this.createSnapshot()
    this.notify()
  }

  setActiveTab(activeTab) {
    this.state.activeTab = activeTab
    this.commit()
  }

  reset() {
    this.state = new EquipmentDetailState()
    this.commit()
  }
}
