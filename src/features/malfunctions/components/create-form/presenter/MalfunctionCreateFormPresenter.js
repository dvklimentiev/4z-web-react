import MalfunctionTypeFilter from '../../../../malfunction-types/model/filter/MalfunctionTypeFilter'
import MalfunctionState, {
  isMalfunctionState,
} from '../../../model/data/MalfunctionState'

export default class MalfunctionCreateFormPresenter {
  constructor({ manager, malfunctionTypesManager, malfunctionsManager }) {
    if (!manager || !malfunctionTypesManager || !malfunctionsManager) {
      throw new Error('Malfunction create form dependencies are required.')
    }

    this.manager = manager
    this.malfunctionTypesManager = malfunctionTypesManager
    this.malfunctionsManager = malfunctionsManager
    this.typesRequestId = 0
  }

  async loadTypes(filterData = {}) {
    const requestId = ++this.typesRequestId

    this.manager.setTypesLoading(true)

    try {
      const filter = new MalfunctionTypeFilter({
        ...filterData,
        page: filterData.page ?? 0,
      })

      const types = await this.malfunctionTypesManager.find(filter)

      if (requestId === this.typesRequestId) {
        this.manager.setTypes(types)
      }
    } catch (error) {
      if (requestId === this.typesRequestId) {
        this.manager.setTypesError(error)
      }
    } finally {
      if (requestId === this.typesRequestId) {
        this.manager.setTypesLoading(false)
      }
    }
  }

  cancelTypesLoading() {
    this.typesRequestId += 1
  }

  changeField(name, value) {
    this.manager.updateField(name, value)
  }

  async submit({ unitId, equipmentId } = {}) {
    const { form } = this.manager.getState()
    const unit = Number(unitId)
    const part = Number(equipmentId)
    const type = Number(form.type)
    const name = form.name.trim()
    const description = form.description.trim()
    const level = Number(form.level)

    this.manager.clearSubmitError()

    if (!Number.isInteger(unit) || unit <= 0) {
      this.manager.setSubmitError(null, 'invalidUnit')
      return null
    }

    if (!Number.isInteger(part) || part <= 0) {
      this.manager.setSubmitError(null, 'invalidEquipment')
      return null
    }

    if (!Number.isInteger(type) || type <= 0) {
      this.manager.setSubmitError(null, 'typeRequired')
      return null
    }

    if (!name) {
      this.manager.setSubmitError(null, 'nameRequired')
      return null
    }

    if (!description) {
      this.manager.setSubmitError(null, 'descriptionRequired')
      return null
    }

    if (!Number.isInteger(level) || level < 0 || level > 9) {
      this.manager.setSubmitError(null, 'levelInvalid')
      return null
    }

    const payload = {
      unit,
      part,
      type,
      name,
      description,
      level,
      state: isMalfunctionState(form.state)
        ? form.state
        : MalfunctionState.DETECTED,
    }

    if (form.date) {
      const date = new Date(form.date)

      if (Number.isNaN(date.getTime())) {
        this.manager.setSubmitError(null, 'invalidDate')
        return null
      }

      payload.date = date.toISOString()
    }

    this.manager.setSending(true)

    try {
      const createdId = await this.malfunctionsManager.create(payload)

      this.manager.resetForm()

      return createdId
    } catch (error) {
      this.manager.setSubmitError(error, 'create')
      return null
    } finally {
      this.manager.setSending(false)
    }
  }

  createTypeOptions(types) {
    return types.map((type) => ({
      id: type.id,
      name: type.name,
      level: type.level,
    }))
  }
}
