import EquipmentsFilter from '../../../model/filter/EquipmentsFilter'

const OPEN_IDS_STORAGE_KEY = 'equipments.openIds'
const MIN_SIDEBAR_WIDTH = 265
const MAX_SIDEBAR_RATIO = 0.3

export default class EquipmentsExplorerPresenter {
  constructor({ manager, equipmentsManager, unitId, userId, storage = null }) {
    this.manager = manager
    this.equipmentsManager = equipmentsManager
    this.unitId = unitId
    this.userId = userId
    this.storage = storage
    this.detailRequestId = 0
    this.isInitialized = false
  }

  async initialize() {
    if (this.isInitialized) {
      return
    }

    this.isInitialized = true
    this.restoreOpenIds()
    await this.loadTree()
  }

  async loadTree() {
    this.manager.setTreeError('')
    this.manager.setTreeLoading(true)

    try {
      const unitId = Number(this.unitId)

      if (!Number.isFinite(unitId) || unitId <= 0) {
        throw new Error('Не указан объект для загрузки оборудования')
      }

      const userId = Number(this.userId)

      if (!Number.isFinite(userId) || userId <= 0) {
        throw new Error('Не указан пользователь для проверки доступа')
      }

      const filter = new EquipmentsFilter({
        unit: unitId,
        search: null,
        page: 0,
      })

      const items = await this.equipmentsManager.accessibleTree(filter, userId)

      this.manager.setItems(items)
    } catch (error) {
      this.manager.setItems([])
      this.manager.setTreeError(
        error instanceof Error
          ? error.message
          : 'Не удалось загрузить оборудование',
      )
    } finally {
      this.manager.setTreeLoading(false)
    }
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
      const value = this.storage.getItem(OPEN_IDS_STORAGE_KEY)
      const openIds = JSON.parse(value || '[]')

      this.manager.setOpenIds(Array.isArray(openIds) ? openIds : [])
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

      this.storage.setItem(OPEN_IDS_STORAGE_KEY, JSON.stringify(openIds))
    } catch {
      // Ошибка localStorage не должна ломать страницу.
    }
  }

  startResizing() {
    this.manager.setResizing(true)
  }

  stopResizing() {
    this.manager.setResizing(false)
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

  async selectItem(item) {
    if (item?.id == null || !['equipment', 'sensor'].includes(item.type)) {
      this.manager.setDetailError('Неверный тип элемента оборудования')
      return
    }

    const requestId = ++this.detailRequestId

    this.manager.setSelected({
      id: item.id,
      type: item.type,
    })
    this.manager.setDetail(null)
    this.manager.setDetailError('')
    this.manager.setDetailLoading(true)

    try {
      const detail =
        item.type === 'equipment'
          ? await this.equipmentsManager.getEquipment(item.id)
          : await this.equipmentsManager.getSensor(item.id)

      if (requestId !== this.detailRequestId) {
        return
      }

      this.manager.setDetail(detail)
    } catch (error) {
      if (requestId !== this.detailRequestId) {
        return
      }

      this.manager.setDetailError(
        error instanceof Error ? error.message : 'Не удалось загрузить данные',
      )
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
