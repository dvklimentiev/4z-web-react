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
      parameters: this.state.parameters,
      isParametersLoading: this.state.isParametersLoading,
      parametersError: this.state.parametersError,
      areParametersLoaded: this.state.areParametersLoaded,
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

  beginParametersLoading() {
    this.state.isParametersLoading = true
    this.state.parametersError = null
    this.commit()
  }

  setParameters(parameters) {
    this.state.parameters = Array.isArray(parameters) ? parameters : []
    this.state.isParametersLoading = false
    this.state.parametersError = null
    this.state.areParametersLoaded = true
    this.commit()
  }

  setParametersError(error) {
    this.state.parameters = []
    this.state.isParametersLoading = false
    this.state.parametersError = error
    this.state.areParametersLoaded = false
    this.commit()
  }

  reset() {
    this.state = new EquipmentDetailState()
    this.commit()
  }
}
