export default class EquipmentDetailState {
  constructor() {
    this.activeTab = 'overview'
    this.parameters = []
    this.isParametersLoading = false
    this.parametersError = null
    this.areParametersLoaded = false

    Object.seal(this)
  }
}
