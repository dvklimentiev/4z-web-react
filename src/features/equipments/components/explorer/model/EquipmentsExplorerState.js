export default class EquipmentsExplorerState {
  constructor() {
    this.items = []
    this.search = ''
    this.selected = null
    this.detail = null

    this.isTreeLoading = true
    this.treeError = null

    this.isDetailLoading = false
    this.detailError = null

    this.sidebarWidth = 265
    this.isResizing = false
    this.openIds = []

    Object.seal(this)
  }
}
