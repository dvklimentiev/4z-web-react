import MalfunctionListWidgetPresenter from '../presenter/MalfunctionListWidgetPresenter'
import MalfunctionListWidgetManager from './MalfunctionListWidgetManager'

export default class MalfunctionListWidgetFactory {
  static create({ malfunctionsManager, malfunctionNavigator, unitId }) {
    const manager = new MalfunctionListWidgetManager()

    const presenter = new MalfunctionListWidgetPresenter({
      manager,
      malfunctionsManager,
      malfunctionNavigator,
      unitId,
    })

    return {
      presenter,
    }
  }
}
