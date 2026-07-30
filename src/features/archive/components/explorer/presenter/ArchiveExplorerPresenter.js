import DatasetsFilter from '../../../model/filter/DatasetsFilter'
import Dataset from '../../../model/data/Dataset'
import DatasetTreeModel from '../../list/model/DatasetTreeModel'

const MIN_SIDEBAR_WIDTH = 265
const MAX_SIDEBAR_RATIO = 0.3

function getErrorMessage(error, fallback) {
  return error instanceof Error ? error.message : fallback
}

function copyDataset(source) {
  const dataset = Object.assign(new Dataset(), source)

  dataset.proxy = source.proxy

  return dataset
}

function getRemovedDatasetIds(items, targetId) {
  const removedIds = new Set([String(targetId)])
  let hasChanges = true

  while (hasChanges) {
    hasChanges = false

    items.forEach((item) => {
      const id = String(item.id)
      const parent = String(item.parent)

      if (removedIds.has(parent) && !removedIds.has(id)) {
        removedIds.add(id)
        hasChanges = true
      }
    })
  }

  return removedIds
}

export default class ArchiveExplorerPresenter {
  constructor({
    manager,
    archiveManager,
    storage = null,
    unitId,
    userId,
    confirmRemove = null,
  } = {}) {
    if (!manager || typeof manager.getState !== 'function') {
      throw new Error('Invalid archive explorer manager.')
    }

    if (
      !archiveManager ||
      typeof archiveManager.find !== 'function' ||
      typeof archiveManager.get !== 'function' ||
      typeof archiveManager.create !== 'function' ||
      typeof archiveManager.updateProfile !== 'function' ||
      typeof archiveManager.remove !== 'function'
    ) {
      throw new Error('Invalid archive manager.')
    }

    this.manager = manager
    this.archiveManager = archiveManager
    this.storage = storage

    this.unitId = unitId
    this.userId = userId

    this.confirmRemove =
      typeof confirmRemove === 'function' ? confirmRemove : () => false

    this.isInitialized = false
    this.detailRequestId = 0
  }

  async initialize() {
    if (this.isInitialized) {
      return
    }

    this.isInitialized = true

    this.restoreOpenIds()
    this.restoreSidebarWidth()

    const items = await this.loadList()
    const selectedId = this.getStoredSelectedDatasetId()

    const selectedExists = items.some(
      (item) => String(item.id) === String(selectedId),
    )

    if (selectedId && selectedExists) {
      await this.selectDataset(selectedId)
    } else if (selectedId) {
      this.saveSelectedDatasetId(null)
    }
  }

  async loadList() {
    this.manager.startListLoading()

    try {
      const unit = Number(this.unitId)

      if (!Number.isFinite(unit) || unit <= 0) {
        throw new Error('Не указано подразделение для загрузки аналитики.')
      }

      const filter = new DatasetsFilter({
        unit,
        search: null,
        page: 0,
      })

      const items = await this.archiveManager.find(filter)

      this.manager.finishListLoading(items)

      return items
    } catch (error) {
      this.manager.failListLoading(
        getErrorMessage(error, 'Не удалось загрузить наборы данных.'),
      )

      return []
    }
  }

  changeSearch(value) {
    this.manager.setSearch(typeof value === 'string' ? value : '')
  }

  selectRelativeDataset(step) {
    const normalizedStep = Math.sign(Number(step))

    if (normalizedStep === 0) {
      throw new Error('Dataset selection step must not be zero.')
    }

    const state = this.manager.getState()

    const orderedDatasets = new DatasetTreeModel(state.items).getOrdered(
      state.search,
    )

    if (!orderedDatasets.length) {
      return null
    }

    const currentIndex = orderedDatasets.findIndex(
      (item) => String(item.id) === String(state.selectedId),
    )

    const nextIndex =
      currentIndex < 0
        ? 0
        : Math.max(
            0,
            Math.min(currentIndex + normalizedStep, orderedDatasets.length - 1),
          )

    const nextDataset = orderedDatasets[nextIndex]

    if (
      state.selectedDataset &&
      String(nextDataset.id) === String(state.selectedId)
    ) {
      return state.selectedDataset
    }

    return this.selectDataset(nextDataset)
  }

  async selectDataset(itemOrId) {
    const id = itemOrId && typeof itemOrId === 'object' ? itemOrId.id : itemOrId

    const requestId = ++this.detailRequestId

    this.manager.startDetailLoading(id)

    try {
      const dataset = await this.archiveManager.get(id)

      if (requestId !== this.detailRequestId) {
        return null
      }

      this.manager.finishDetailLoading(dataset)
      this.saveSelectedDatasetId(dataset.id)

      return dataset
    } catch (error) {
      if (requestId !== this.detailRequestId) {
        return null
      }

      this.manager.failDetailLoading(
        getErrorMessage(error, 'Не удалось загрузить набор данных.'),
      )

      return null
    }
  }

  closeDetail() {
    this.detailRequestId += 1
    this.manager.clearDetail()
    this.saveSelectedDatasetId(null)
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
      this.storage.saveOpenIds(this.manager.getState().openIds)
    } catch {
      // Ошибка хранилища не должна ломать дерево.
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
      this.storage.saveSidebarWidth(this.manager.getState().sidebarWidth)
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

    if (action === 'create') {
      const parent = item?.id != null ? item : null

      this.openCreate(parent)

      return parent
    }

    if (!item || item.id == null) {
      return null
    }

    if (action === 'remove') {
      return this.requestRemoveDataset(item)
    }

    if (action === 'edit') {
      const state = this.manager.getState()

      let dataset =
        String(state.selectedId) === String(item.id)
          ? state.selectedDataset
          : null

      if (!dataset) {
        dataset = await this.selectDataset(item)
      }

      if (dataset) {
        this.openProfile(dataset)
      }

      return dataset
    }

    return null
  }

  getStoredSelectedDatasetId() {
    if (!this.storage) {
      return null
    }

    try {
      return this.storage.getSelectedDatasetId()
    } catch {
      return null
    }
  }

  openCreate(parent = null) {
    this.manager.openCreate(parent)
  }

  closeCreate() {
    this.manager.closeCreate()
  }

  openProfile(dataset = null) {
    const target = dataset ?? this.manager.getState().selectedDataset

    if (!target) {
      return
    }

    this.manager.openProfile(target)
  }

  closeProfile() {
    this.manager.closeProfile()
  }

  async createDataset(profile) {
    const dataset = new Dataset()

    dataset.parent = profile?.parentId == null ? null : Number(profile.parentId)

    dataset.unit = Number(this.unitId)
    dataset.author = Number(this.userId)

    dataset.name = profile?.name ?? ''
    dataset.description = profile?.description ?? ''

    dataset.proxy.level = 0

    this.manager.setDetailError('')

    try {
      const result = await this.archiveManager.create(dataset)

      await this.loadList()
      this.manager.closeCreate()

      const createdId = result?.insertId ?? result?.id ?? null

      if (createdId) {
        await this.selectDataset(createdId)
      }

      return result
    } catch (error) {
      this.manager.setDetailError(
        getErrorMessage(error, 'Не удалось создать набор данных.'),
      )

      return null
    }
  }

  async requestRemoveDataset(dataset = null) {
    const target = dataset ?? this.manager.getState().selectedDataset

    if (!target) {
      return null
    }

    let confirmed

    try {
      confirmed = await this.confirmRemove(target)
    } catch {
      return null
    }

    if (!confirmed) {
      return null
    }

    return this.removeDataset(target)
  }

  async removeDataset(datasetOrId = null) {
    const state = this.manager.getState()

    const target = datasetOrId ?? state.selectedDataset

    const id = target && typeof target === 'object' ? target.id : target

    const removedIds = getRemovedDatasetIds(state.items, id)

    this.manager.setDetailError('')

    try {
      const result = await this.archiveManager.remove(id)

      if (
        state.selectedId != null &&
        removedIds.has(String(state.selectedId))
      ) {
        this.closeDetail()
      }

      if (
        state.profileDataset?.id != null &&
        removedIds.has(String(state.profileDataset.id))
      ) {
        this.manager.closeProfile()
      }

      if (
        state.createParentDataset?.id != null &&
        removedIds.has(String(state.createParentDataset.id))
      ) {
        this.manager.closeCreate()
      }

      await this.loadList()

      return result
    } catch (error) {
      this.manager.setDetailError(
        getErrorMessage(error, 'Не удалось удалить набор данных.'),
      )

      return null
    }
  }

  updateProfile(profile) {
    const dataset = this.manager.getState().profileDataset

    return this.saveProfile(dataset, profile, {
      closeProfile: true,
    })
  }

  updateSelectedProfile(profile) {
    const dataset = this.manager.getState().selectedDataset

    return this.saveProfile(dataset, profile)
  }

  async saveProfile(currentDataset, profile, { closeProfile = false } = {}) {
    if (!currentDataset) {
      this.manager.setDetailError('Набор данных для редактирования не выбран.')

      return null
    }

    const requestId = ++this.detailRequestId
    const dataset = copyDataset(currentDataset)

    dataset.name =
      typeof profile?.name === 'string' ? profile.name : currentDataset.name

    dataset.description =
      typeof profile?.description === 'string'
        ? profile.description
        : currentDataset.description

    this.manager.setDetailLoading(true)
    this.manager.setDetailError('')

    try {
      await this.archiveManager.updateProfile(dataset)

      const updatedDataset = await this.archiveManager.get(dataset.id)

      if (requestId !== this.detailRequestId) {
        return null
      }

      this.manager.finishDetailLoading(updatedDataset)

      if (closeProfile) {
        this.manager.closeProfile()
      }

      await this.loadList()

      return updatedDataset
    } catch (error) {
      if (requestId !== this.detailRequestId) {
        return null
      }

      this.manager.setDetailLoading(false)

      this.manager.setDetailError(
        getErrorMessage(error, 'Не удалось изменить набор данных.'),
      )

      return null
    }
  }

  synchronizeSelectedDataset(dataset) {
    if (!(dataset instanceof Dataset)) {
      throw new Error('Selected dataset must be a Dataset.')
    }

    const state = this.manager.getState()

    if (
      state.selectedId == null ||
      String(state.selectedId) !== String(dataset.id)
    ) {
      return null
    }

    this.manager.finishDetailLoading(dataset)

    return dataset
  }

  saveSelectedDatasetId(id) {
    if (!this.storage) {
      return
    }

    try {
      this.storage.saveSelectedDatasetId(id)
    } catch {
      // Ошибка хранилища не должна ломать выбор dataset.
    }
  }
}
