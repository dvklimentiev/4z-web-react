import AboutManager from './model/manager'
import AboutRemoteAPI from './model/remoteAPI'
import AboutStateManager from './model/state/AboutStateManager'
import AboutPresenter from './presenter/AboutPresenter'

export default class AboutFactory {
  static create({ connector, unitId } = {}) {
    const remoteAPI = new AboutRemoteAPI(connector)

    const manager = new AboutManager(remoteAPI)

    const stateManager = new AboutStateManager()

    const presenter = new AboutPresenter({
      manager,
      stateManager,
      unitId,
    })

    return {
      manager,
      stateManager,
      presenter,
    }
  }
}
