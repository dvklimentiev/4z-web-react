import SchemesFilter from '../../../model/filter/SchemesFilter'
import Scheme from '../../../model/data/Scheme'

const MIN_SIDEBAR_WIDTH = 265
const MAX_SIDEBAR_RATIO = 0.3

function copyScheme(source) {
  return Object.assign(new Scheme(), source)
}

export default class SchemesExplorerPresenter {
  constructor({ manager, schemesManager, unitId, userId, storage = null }) {
    if (!manager || typeof manager.getState !== 'function') {
      throw new Error('Invalid schemes explorer manager.')
    }

    if (
      !schemesManager ||
      typeof schemesManager.find !== 'function' ||
      typeof schemesManager.get !== 'function'
    ) {
      throw new Error('Invalid schemes manager.')
    }

    this.manager = manager
    this.schemesManager = schemesManager
    this.unitId = unitId
    this.userId = userId

    this.storage = storage

    this.isInitialized = false
    this.detailRequestId = 0
    this.permissions = {
      canCreate: false,
      canUpdate: false,
      canRemove: false,
    }
  }

  setPermissions({
    canCreate = false,
    canUpdate = false,
    canRemove = false,
  } = {}) {
    this.permissions = {
      canCreate: canCreate === true,
      canUpdate: canUpdate === true,
      canRemove: canRemove === true,
    }

    const state = this.manager.getState()

    if (!this.permissions.canCreate && state.isCreateOpen) {
      this.closeCreate()
    }

    if (!this.permissions.canUpdate && state.isProfileOpen) {
      this.closeProfile()
    }

    if (!this.permissions.canUpdate && state.editorScheme) {
      this.closeEditor()
    }
  }

  async initialize(initialSchemeId = null) {
    if (this.isInitialized) {
      return
    }

    this.isInitialized = true
    this.restoreOpenIds()
    this.restoreSidebarWidth()

    await this.loadList()

    if (initialSchemeId !== null && initialSchemeId !== undefined) {
      await this.selectScheme(initialSchemeId)
    }
  }

  async loadList() {
    this.manager.startListLoading()

    try {
      const unitId = Number(this.unitId)

      if (!Number.isFinite(unitId) || unitId <= 0) {
        this.manager.failListLoading(null, 'unitRequired')
        return []
      }

      const filter = new SchemesFilter({
        unit: unitId,
        search: null,
        page: 0,
      })

      const items = await this.schemesManager.find(filter)

      this.manager.finishListLoading(items)

      return items
    } catch (error) {
      this.manager.failListLoading(error, 'listLoad')

      return []
    }
  }

  changeSearch(value) {
    this.manager.setSearch(typeof value === 'string' ? value : '')
  }

  restoreOpenIds() {
    if (!this.storage) {
      return
    }

    try {
      this.manager.setOpenIds(this.storage.getOpenIds())
    } catch {
      this.manager.setOpenIds([])
    }
  }

  toggleOpenId(id) {
    this.manager.toggleOpenId(id)

    if (!this.storage) {
      return
    }

    try {
      const { openIds } = this.manager.getState()

      this.storage.saveOpenIds(openIds)
    } catch {
      // Ошибка хранилища не должна ломать дерево схем.
    }
  }

  restoreSidebarWidth() {
    if (!this.storage) {
      return
    }

    try {
      this.manager.setSidebarWidth(this.storage.getSidebarWidth())
    } catch {
      this.manager.setSidebarWidth(MIN_SIDEBAR_WIDTH)
    }
  }

  startSidebarResizing() {
    this.manager.setSidebarResizing(true)
  }

  stopSidebarResizing() {
    this.manager.setSidebarResizing(false)

    if (!this.storage) {
      return
    }

    try {
      const { sidebarWidth } = this.manager.getState()

      this.storage.saveSidebarWidth(sidebarWidth)
    } catch {
      // Ошибка сохранения ширины не должна ломать страницу.
    }
  }

  resizeSidebar(pointerX, pageLeft, pageWidth) {
    if (!this.manager.getState().isSidebarResizing) {
      return
    }

    const requestedWidth = pointerX - pageLeft
    const maxWidth = Math.max(MIN_SIDEBAR_WIDTH, pageWidth * MAX_SIDEBAR_RATIO)

    const sidebarWidth = Math.max(
      MIN_SIDEBAR_WIDTH,
      Math.min(maxWidth, requestedWidth),
    )

    this.manager.setSidebarWidth(sidebarWidth)
  }

  openContextMenu(event, item = null) {
    this.manager.setContextMenu({
      x: event.clientX,
      y: event.clientY,
      item,
    })
  }

  closeContextMenu() {
    this.manager.setContextMenu(null)
  }

  async handleContextAction(action, item = null) {
    this.closeContextMenu()

    const permission = {
      create: 'canCreate',
      edit: 'canUpdate',
      rename: 'canUpdate',
      remove: 'canRemove',
    }[action]

    if (!permission || !this.permissions[permission]) {
      return null
    }

    if (!item) {
      if (action === 'create') this.openCreate(null)
      return null
    }

    const state = this.manager.getState()

    let scheme =
      String(state.selectedId) === String(item.id) ? state.selectedScheme : null

    if (!scheme) {
      scheme = await this.selectScheme(item)
    }

    if (!scheme || !this.permissions[permission]) {
      return null
    }

    if (action === 'create') this.openCreate(scheme)
    if (action === 'rename') this.openProfile()
    if (action === 'edit') this.openEditor(scheme)

    return scheme
  }

  openCreate(parent = null) {
    if (!this.permissions.canCreate) return null
    this.manager.openCreate(parent)
  }

  closeCreate() {
    this.manager.closeCreate()
  }

  openProfile() {
    if (!this.permissions.canUpdate) return null
    const { selectedScheme } = this.manager.getState()

    if (!selectedScheme) {
      return
    }

    this.manager.openProfile()
  }

  closeProfile() {
    this.manager.closeProfile()
  }

  openEditor(scheme = null) {
    if (!this.permissions.canUpdate) return null
    const editorScheme = scheme ?? this.manager.getState().selectedScheme

    if (!editorScheme) {
      return
    }

    this.manager.setEditorScheme(editorScheme)
  }

  closeEditor() {
    this.manager.setEditorScheme(null)
  }

  async selectScheme(itemOrId) {
    const id = itemOrId && typeof itemOrId === 'object' ? itemOrId.id : itemOrId

    const requestId = ++this.detailRequestId

    this.manager.startDetailLoading(id)

    try {
      const scheme = await this.schemesManager.get(id)

      if (requestId !== this.detailRequestId) {
        return null
      }

      this.manager.finishDetailLoading(scheme)

      return scheme
    } catch (error) {
      if (requestId !== this.detailRequestId) {
        return null
      }

      this.manager.failDetailLoading(error, 'detailLoad')

      return null
    }
  }

  async updateProfile(profile) {
    if (!this.permissions.canUpdate) return null
    const currentScheme = this.manager.getState().selectedScheme

    if (!currentScheme) {
      this.manager.setDetailError(null, 'schemeRequired')
      return null
    }

    const scheme = copyScheme(currentScheme)

    scheme.name = profile?.name ?? currentScheme.name
    scheme.description = profile?.description ?? currentScheme.description

    this.manager.setDetailLoading(true)
    this.manager.clearDetailError()

    try {
      await this.schemesManager.updateProfile(scheme)

      const updatedScheme = await this.schemesManager.get(scheme.id)

      this.manager.finishDetailLoading(updatedScheme)
      this.manager.closeProfile()

      await this.loadList()

      return updatedScheme
    } catch (error) {
      this.manager.setDetailLoading(false)
      this.manager.setDetailError(error, 'update')

      return null
    }
  }

  async createScheme(profile) {
    if (!this.permissions.canCreate) return null
    const state = this.manager.getState()
    const scheme = new Scheme()

    scheme.parent = state.createParentScheme?.id ?? null
    scheme.unit = Number(this.unitId)
    scheme.author = Number(this.userId)
    scheme.name = profile?.name ?? ''
    scheme.description = profile?.description ?? ''

    this.manager.clearDetailError()

    try {
      const result = await this.schemesManager.create(scheme)

      await this.loadList()
      this.manager.closeCreate()

      if (result?.insertId) {
        await this.selectScheme(result.insertId)
      }

      return result
    } catch (error) {
      this.manager.setDetailError(error, 'create')

      return null
    }
  }

  updateEditorProxy(proxy) {
    if (!this.permissions.canUpdate) return null
    const currentScheme = this.manager.getState().editorScheme

    if (!currentScheme) {
      return null
    }

    const scheme = copyScheme(currentScheme)

    scheme.proxy = proxy && typeof proxy === 'object' ? proxy : {}

    this.manager.setEditorScheme(scheme)

    return scheme
  }

  async saveModel(model) {
    if (!this.permissions.canUpdate) return null
    const state = this.manager.getState()
    const currentScheme = state.editorScheme

    if (!currentScheme) {
      this.manager.setDetailError(null, 'editorSchemeRequired')
      return null
    }

    const scheme = copyScheme(currentScheme)

    scheme.data = model && typeof model === 'object' ? model : { nodes: [] }

    this.manager.clearDetailError()

    try {
      await this.schemesManager.updateModel(scheme)

      const updatedScheme = await this.schemesManager.get(scheme.id)

      this.manager.setEditorScheme(updatedScheme)

      if (String(state.selectedId) === String(updatedScheme.id)) {
        this.manager.finishDetailLoading(updatedScheme)
      }

      return updatedScheme
    } catch (error) {
      this.manager.setDetailError(error, 'save')

      return null
    }
  }

  async removeScheme(schemeOrId = null) {
    if (!this.permissions.canRemove) return null
    const state = this.manager.getState()
    const target = schemeOrId ?? state.selectedScheme
    const id = target && typeof target === 'object' ? target.id : target

    this.manager.clearDetailError()

    try {
      const result = await this.schemesManager.remove(id)

      if (state.editorScheme && String(state.editorScheme.id) === String(id)) {
        this.manager.setEditorScheme(null)
      }

      this.closeDetail()
      await this.loadList()

      return result
    } catch (error) {
      this.manager.setDetailError(error, 'remove')

      return null
    }
  }

  closeDetail() {
    this.detailRequestId += 1
    this.manager.clearDetail()
  }
}
