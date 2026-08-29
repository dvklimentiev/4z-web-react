import SchemesExplorerState from './SchemesExplorerState'
import { createErrorState } from '../../../../../shared/lib/errorState'

export default class SchemesExplorerManager {
  constructor() {
    this.state = new SchemesExplorerState()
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
      search,
    })
  }

  startDetailLoading(id) {
    this.update({
      selectedId: id,
      selectedScheme: null,
      isDetailLoading: true,
      detailError: null,
    })
  }

  finishDetailLoading(scheme) {
    this.update({
      selectedScheme: scheme,
      isDetailLoading: false,
      detailError: null,
    })
  }

  failDetailLoading(error, fallbackCode = 'detailLoad') {
    this.update({
      selectedScheme: null,
      isDetailLoading: false,
      detailError: createErrorState(error, fallbackCode),
    })
  }

  setDetailLoading(isDetailLoading) {
    this.update({
      isDetailLoading,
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
      selectedScheme: null,
      isDetailLoading: false,
      detailError: null,
    })
  }

  openProfile() {
    this.update({
      isProfileOpen: true,
    })
  }

  closeProfile() {
    this.update({
      isProfileOpen: false,
    })
  }

  openCreate(parent = null) {
    this.update({
      isCreateOpen: true,
      createParentScheme: parent,
    })
  }

  closeCreate() {
    this.update({
      isCreateOpen: false,
      createParentScheme: null,
    })
  }

  setContextMenu(contextMenu) {
    this.update({
      contextMenu,
    })
  }

  setEditorScheme(editorScheme) {
    this.update({
      editorScheme,
    })
  }

  setSidebarWidth(sidebarWidth) {
    this.update({
      sidebarWidth,
    })
  }

  setSidebarResizing(isSidebarResizing) {
    this.update({
      isSidebarResizing,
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
