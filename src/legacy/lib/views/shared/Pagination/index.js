import Model from './Model'
import View from './View'
import Presenter from './Presenter'

function createPagination(props, callbacks) {
  const view = new View()
  const model = new Model(100, 3)
  const component = new Presenter(model, view)
  return component
}

export default createPagination
