import EquipmentsExplorerState from './EquipmentsExplorerState'

export default class EquipmentsExplorerManager {
  constructor() {
    this.state = new EquipmentsExplorerState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      items: this.state.items,
      search: this.state.search,
      selected: this.state.selected ? { ...this.state.selected } : null,
      detail: this.state.detail,
      isTreeLoading: this.state.isTreeLoading,
      treeError: this.state.treeError,
      isDetailLoading: this.state.isDetailLoading,
      detailError: this.state.detailError,
      sidebarWidth: this.state.sidebarWidth,
      isResizing: this.state.isResizing,
      openIds: [...this.state.openIds],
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

  setItems(items) {
    this.state.items = Array.isArray(items) ? items : []
    this.commit()
  }

  setSearch(search) {
    this.state.search = search
    this.commit()
  }

  setTreeLoading(isLoading) {
    this.state.isTreeLoading = isLoading
    this.commit()
  }

  setTreeError(error) {
    this.state.treeError = error
    this.commit()
  }

  setSelected(selected) {
    this.state.selected = selected
    this.commit()
  }

  setDetail(detail) {
    this.state.detail = detail
    this.commit()
  }

  setDetailLoading(isLoading) {
    this.state.isDetailLoading = isLoading
    this.commit()
  }

  setDetailError(error) {
    this.state.detailError = error
    this.commit()
  }

  clearDetail() {
    this.state.selected = null
    this.state.detail = null
    this.state.detailError = ''
    this.state.isDetailLoading = false
    this.commit()
  }

  setSidebarWidth(width) {
    this.state.sidebarWidth = width
    this.commit()
  }

  setResizing(isResizing) {
    this.state.isResizing = isResizing
    this.commit()
  }

  setOpenIds(openIds) {
    this.state.openIds = [...openIds]
    this.commit()
  }

  toggleOpenId(id) {
    const key = String(id)
    const next = new Set(this.state.openIds.map(String))

    if (next.has(key)) {
      next.delete(key)
    } else {
      next.add(key)
    }

    this.state.openIds = [...next]
    this.commit()
  }
}
