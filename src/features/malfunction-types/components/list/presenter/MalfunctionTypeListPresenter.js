import MalfunctionTypeFilter from '../../../model/filter/MalfunctionTypeFilter'

export default class MalfunctionTypeListPresenter {
  constructor({ manager, malfunctionTypesManager }) {
    if (!manager || !malfunctionTypesManager) {
      throw new Error('Malfunction type list dependencies are required.')
    }

    this.manager = manager
    this.malfunctionTypesManager = malfunctionTypesManager
    this.requestId = 0
  }

  async load(filterData = {}) {
    const requestId = ++this.requestId

    this.manager.startLoading()

    try {
      const filter = new MalfunctionTypeFilter({
        ...filterData,
        page: filterData.page ?? 0,
      })

      const items = await this.malfunctionTypesManager.find(filter)

      if (requestId === this.requestId) {
        this.manager.setItems(items)
      }
    } catch (error) {
      if (requestId === this.requestId) {
        this.manager.setError(error, 'listLoad')
      }
    } finally {
      if (requestId === this.requestId) {
        this.manager.finishLoading()
      }
    }
  }

  cancel() {
    this.requestId += 1
  }

  async remove(id) {
    const typeId = Number(id)

    if (!Number.isInteger(typeId) || typeId <= 0) {
      this.manager.setDeleteError(null, 'invalidId')
      return false
    }

    this.manager.startDeleting(typeId)

    try {
      await this.malfunctionTypesManager.remove(typeId)
      this.manager.removeItem(typeId)

      return true
    } catch (error) {
      this.manager.setDeleteError(error, 'remove')
      return false
    } finally {
      this.manager.finishDeleting()
    }
  }

  createViewModels(items) {
    return items.map((item, index) => ({
      key: item.id ?? `malfunction-type-${index}`,
      id: item.id,
      name: item.name,
      description: item.description,
      level: item.level,
      unitId: item.unit,
      componentId: item.component,
    }))
  }
}
