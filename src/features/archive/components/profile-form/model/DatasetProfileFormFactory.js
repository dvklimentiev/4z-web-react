import DatasetProfileFormPresenter from '../presenter/DatasetProfileFormPresenter'
import DatasetProfileFormManager from './DatasetProfileFormManager'

export default class DatasetProfileFormFactory {
  static create({ dataset = null, parent = null, onSave } = {}) {
    const manager = new DatasetProfileFormManager({
      dataset,
      parent,
    })

    const presenter = new DatasetProfileFormPresenter({
      manager,
      onSave,
    })

    return {
      manager,
      presenter,
    }
  }
}
