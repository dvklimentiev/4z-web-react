import DashboardEditorPresenter from '../presenter/DashboardEditorPresenter'
import DashboardEditorManager from './DashboardEditorManager'

export default class DashboardEditorFactory {
  static create({ onSave, createWidgetId }) {
    const manager = new DashboardEditorManager()

    const presenter = new DashboardEditorPresenter({
      manager,
      onSave,
      createWidgetId,
    })

    return {
      manager,
      presenter,
    }
  }
}
