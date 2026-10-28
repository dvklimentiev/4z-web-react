import EquipmentsFilter from '../../../model/filter/EquipmentsFilter'

const MIN_SIDEBAR_WIDTH = 265
const MAX_SIDEBAR_RATIO = 0.3

export default class EquipmentsExplorerPresenter {
  constructor({
    manager,
    equipmentsManager,
    unitId,
    userId,
    storage = null,
    initialPartId = null,
  }) {
    this.manager = manager
    this.equipmentsManager = equipmentsManager
    this.unitId = unitId
    this.userId = userId
    this.storage = storage
    this.initialPartId = initialPartId
    this.detailRequestId = 0
    this.isInitialized = false
  }

  async initialize() {
    if (this.isInitialized) {
      return
    }

    this.isInitialized = true
    this.restoreOpenIds()
    this.restoreSidebarWidth()
    const items = await this.loadTree()

    await this.openInitialPart(items)
  }

  async loadTree() {
    this.manager.clearTreeError()
    this.manager.setTreeLoading(true)

    try {
      const unitId = Number(this.unitId)

      if (!Number.isFinite(unitId) || unitId <= 0) {
        this.manager.setTreeError(null, 'unitRequired')
        return []
      }

      const userId = Number(this.userId)

      if (!Number.isFinite(userId) || userId <= 0) {
        this.manager.setTreeError(null, 'userRequired')
        return []
      }

      const filter = new EquipmentsFilter({
        unit: unitId,
        search: null,
        page: 0,
      })

      const items = await this.equipmentsManager.accessibleTree(filter, userId)

      this.manager.setItems(items)
      return items
    } catch (error) {
      this.manager.setItems([])
      this.manager.setTreeError(error, 'treeLoad')
      return []
    } finally {
      this.manager.setTreeLoading(false)
    }
  }

  async openInitialPart(items) {
    const partId = Number(this.initialPartId)

    if (!Number.isInteger(partId) || partId <= 0 || !Array.isArray(items)) {
      return
    }

    const target = items.find((item) => {
      if (item.type !== 'sensor') {
        return false
      }

      const itemPartId = Number(String(item.id).split('.').at(-1))

      return itemPartId === partId
    })

    if (!target) {
      return
    }

    const itemById = new Map(items.map((item) => [String(item.id), item]))

    const openIds = new Set(this.manager.getState().openIds.map(String))

    let parentId = target.parent

    while (parentId !== null && parentId !== undefined) {
      const parentKey = String(parentId)

      openIds.add(parentKey)
      parentId = itemById.get(parentKey)?.parent
    }

    this.manager.setOpenIds([...openIds])
    this.saveOpenIds()

    await this.selectItem(target)
  }

  changeSearch(value) {
    this.manager.setSearch(value)
  }

  toggleOpenId(id) {
    this.manager.toggleOpenId(id)
    this.saveOpenIds()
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

  saveOpenIds() {
    if (!this.storage) {
      return
    }

    try {
      const { openIds } = this.manager.getState()

      this.storage.saveOpenIds(openIds)
    } catch {
      // Ошибка сохранения не должна ломать страницу.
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

  startResizing() {
    this.manager.setResizing(true)
  }

  stopResizing() {
    this.manager.setResizing(false)

    if (!this.storage) {
      return
    }

    try {
      const { sidebarWidth } = this.manager.getState()

      this.storage.saveSidebarWidth(sidebarWidth)
    } catch {
      // Ошибка сохранения не должна ломать страницу.
    }
  }

  resizeSidebar(pointerX, pageLeft, pageWidth) {
    if (!this.manager.getState().isResizing) {
      return
    }

    const requestedWidth = pointerX - pageLeft
    const maxWidth = pageWidth * MAX_SIDEBAR_RATIO

    const width = Math.max(
      MIN_SIDEBAR_WIDTH,
      Math.min(maxWidth, requestedWidth),
    )

    this.manager.setSidebarWidth(width)
  }

  getParentEquipmentId(item) {
    const items = this.manager.getState().items
    const byId = new Map(items.map((node) => [String(node.id), node]))
    const visited = new Set([String(item.id)])

    let parentId = item.parent

    while (parentId !== null && parentId !== undefined) {
      const key = String(parentId)

      if (visited.has(key)) return null
      visited.add(key)

      const parent = byId.get(key)

      if (!parent) return null

      if (parent.type === 'equipment') {
        const id = Number(String(parent.id).split('.')[0])

        return Number.isInteger(id) && id > 0 ? id : null
      }

      parentId = parent.parent
    }

    return null
  }

  async selectItem(item) {
    if (item?.id == null || !['equipment', 'sensor'].includes(item.type)) {
      this.manager.setDetailError(null, 'invalidItem')
      return
    }

    const requestId = ++this.detailRequestId

    this.manager.setSelected({
      id: item.id,
      type: item.type,
    })
    this.manager.setDetail(null)
    this.manager.clearDetailError()
    this.manager.setDetailLoading(true)

    try {
      const detail =
        item.type === 'equipment'
          ? await this.equipmentsManager.getEquipment(item.id)
          : await this.equipmentsManager.getSensor(item.id)

      if (requestId !== this.detailRequestId) {
        return
      }

      if (item.type === 'sensor') {
        const equipmentId = Number(detail.equipmentId)

        if (!Number.isInteger(equipmentId) || equipmentId <= 0) {
          detail.equipmentId = this.getParentEquipmentId(item)
        }
      }

      this.manager.setDetail(detail)
    } catch (error) {
      if (requestId !== this.detailRequestId) {
        return
      }

      this.manager.setDetailError(error, 'detailLoad')
    } finally {
      if (requestId === this.detailRequestId) {
        this.manager.setDetailLoading(false)
      }
    }
  }

  closeDetail() {
    this.detailRequestId += 1
    this.manager.clearDetail()
  }
}
