import ArchiveExplorerState from './ArchiveExplorerState'

export default class ArchiveExplorerManager {
  constructor() {
    this.state = new ArchiveExplorerState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      ...this.state,

      items: [...this.state.items],
      openIds: [...this.state.openIds],

      contextMenu: this.state.contextMenu
        ? { ...this.state.contextMenu }
        : null,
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

  update(patch) {
    Object.assign(this.state, patch)
    this.commit()
  }

  startListLoading() {
    this.update({
      isListLoading: true,
      listError: '',
    })
  }

  finishListLoading(items) {
    this.update({
      items: Array.isArray(items) ? items : [],
      isListLoading: false,
      listError: '',
    })
  }

  failListLoading(error) {
    this.update({
      items: [],
      isListLoading: false,
      listError: error,
    })
  }

  setSearch(search) {
    this.update({
      search: typeof search === 'string' ? search : '',
    })
  }

  startDetailLoading(id) {
    this.update({
      selectedId: id,
      selectedDataset: null,
      isDetailLoading: true,
      detailError: '',
    })
  }

  finishDetailLoading(dataset) {
    this.update({
      selectedDataset: dataset,
      isDetailLoading: false,
      detailError: '',
    })
  }

  failDetailLoading(error) {
    this.update({
      selectedDataset: null,
      isDetailLoading: false,
      detailError: error,
    })
  }

  setDetailLoading(isDetailLoading) {
    this.update({
      isDetailLoading: Boolean(isDetailLoading),
    })
  }

  setDetailError(detailError) {
    this.update({
      detailError: typeof detailError === 'string' ? detailError : '',
    })
  }

  clearDetail() {
    this.update({
      selectedId: null,
      selectedDataset: null,
      isDetailLoading: false,
      detailError: '',
    })
  }

  openCreate(parent = null) {
    this.update({
      isCreateOpen: true,
      createParentDataset: parent,
    })
  }

  closeCreate() {
    this.update({
      isCreateOpen: false,
      createParentDataset: null,
    })
  }

  openProfile(dataset) {
    this.update({
      isProfileOpen: true,
      profileDataset: dataset,
    })
  }

  closeProfile() {
    this.update({
      isProfileOpen: false,
      profileDataset: null,
    })
  }

  setContextMenu(contextMenu) {
    this.update({
      contextMenu,
    })
  }

  setSidebarWidth(sidebarWidth) {
    this.update({
      sidebarWidth,
    })
  }

  setSidebarResizing(isSidebarResizing) {
    this.update({
      isSidebarResizing: Boolean(isSidebarResizing),
    })
  }

  setOpenIds(openIds) {
    this.update({
      openIds: Array.isArray(openIds) ? openIds.map(String) : [],
    })
  }

  toggleOpenId(id) {
    const key = String(id)
    const next = new Set(this.state.openIds.map(String))

    if (next.has(key)) {
      next.delete(key)
    } else {
      next.add(key)
    }

    this.update({
      openIds: [...next],
    })
  }
}
