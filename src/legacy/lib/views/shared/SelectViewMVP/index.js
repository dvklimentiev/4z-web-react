import Model from './Model'
import View from './View'
import Presenter from './Presenter'

function createSelect({ checkedValue, items, ...rest }, callbacks) {
  const view = new View({ checkedValue, items, ...rest })
  const model = new Model()
  const component = new Presenter(model, view, callbacks)
  return component
}

export default createSelect
