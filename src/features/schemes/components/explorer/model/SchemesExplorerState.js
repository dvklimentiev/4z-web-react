export default class SchemesExplorerState {
  constructor() {
    this.items = []
    this.search = ''

    this.selectedId = null
    this.selectedScheme = null

    this.isListLoading = true
    this.listError = null

    this.isDetailLoading = false
    this.detailError = null

    this.isProfileOpen = false
    this.isCreateOpen = false
    this.createParentScheme = null

    this.contextMenu = null
    this.editorScheme = null

    this.sidebarWidth = 265
    this.isSidebarResizing = false

    this.openIds = []

    Object.seal(this)
  }
}
