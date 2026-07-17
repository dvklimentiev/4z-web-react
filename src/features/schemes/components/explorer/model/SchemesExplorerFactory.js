import SchemesManager from '../../../model/manager'
import SchemesRemoteAPI from '../../../model/remoteAPI'
import SchemesExplorerPresenter from '../presenter/SchemesExplorerPresenter'
import SchemesExplorerManager from './SchemesExplorerManager'
import SchemesExplorerStorage from './SchemesExplorerStorage'

export default class SchemesExplorerFactory {
  static create({ connector, unitId, userId }) {
    const manager = new SchemesExplorerManager()

    const schemesManager = new SchemesManager(new SchemesRemoteAPI(connector))

    const storage = new SchemesExplorerStorage()

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      storage,
      unitId,
      userId,
    })

    return {
      manager,
      presenter,
      schemesManager,
    }
  }
}
