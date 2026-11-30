import Enum from 'Lib/enum'

/**
 * Статусы регламентных работ.
 * Значения должны совпадать с контрактом backend.
 */
const MaintenanceStatus = new (class extends Enum {
  constructor() {
    super()

    this.UPCOMING = 'upcoming'
    this.IN_PROGRESS = 'in_progress'
    this.COMPLETED = 'completed'

    Object.freeze(this)
  }
})()

export default MaintenanceStatus
