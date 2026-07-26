import ArchiveManager from '../../../model/manager'
import ArchiveRemoteAPI from '../../../model/remoteAPI'
import ArchiveExplorerPresenter from '../presenter/ArchiveExplorerPresenter'
import ArchiveExplorerManager from './ArchiveExplorerManager'
import ArchiveExplorerStorage from './ArchiveExplorerStorage'

export default class ArchiveExplorerFactory {
  static create({ connector, unitId, userId, confirmRemove = null }) {
    const manager = new ArchiveExplorerManager()

    const archiveManager = new ArchiveManager(new ArchiveRemoteAPI(connector))

    const storage = new ArchiveExplorerStorage()

    const presenter = new ArchiveExplorerPresenter({
      manager,
      archiveManager,
      storage,
      unitId,
      userId,
      confirmRemove,
    })

    return {
      manager,
      presenter,
      archiveManager,
    }
  }
}
