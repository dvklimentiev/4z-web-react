export default class ArchiveExplorerState {
  constructor() {
    this.items = []
    this.search = ''

    this.selectedId = null
    this.selectedDataset = null

    this.isListLoading = true
    this.listError = null

    this.isDetailLoading = false
    this.detailError = null

    this.isCreateOpen = false
    this.createParentDataset = null

    this.isProfileOpen = false
    this.profileDataset = null

    this.contextMenu = null

    this.sidebarWidth = 265
    this.isSidebarResizing = false

    this.openIds = []

    Object.seal(this)
  }
}
