import ArchiveExplorerState from './ArchiveExplorerState'
import { createErrorState } from '../../../../../shared/lib/errorState'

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
      listError: null,
    })
  }

  finishListLoading(items) {
    this.update({
      items: Array.isArray(items) ? items : [],
      isListLoading: false,
      listError: null,
    })
  }

  failListLoading(error, fallbackCode = 'listLoad') {
    this.update({
      items: [],
      isListLoading: false,
      listError: createErrorState(error, fallbackCode),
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
      detailError: null,
    })
  }

  finishDetailLoading(dataset) {
    this.update({
      selectedDataset: dataset,
      isDetailLoading: false,
      detailError: null,
    })
  }

  failDetailLoading(error, fallbackCode = 'detailLoad') {
    this.update({
      selectedDataset: null,
      isDetailLoading: false,
      detailError: createErrorState(error, fallbackCode),
    })
  }

  setDetailLoading(isDetailLoading) {
    this.update({
      isDetailLoading: Boolean(isDetailLoading),
    })
  }

  setDetailError(error, fallbackCode = 'update') {
    this.update({
      detailError: createErrorState(error, fallbackCode),
    })
  }

  clearDetailError() {
    this.update({
      detailError: null,
    })
  }

  clearDetail() {
    this.update({
      selectedId: null,
      selectedDataset: null,
      isDetailLoading: false,
      detailError: null,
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
