import Model from './Model'
import View from './View'
import Presenter from './Presenter'

function createDateTimePicker(props, callbacks) {
  const view = new View({ title: props.title })
  const model = new Model()
  const component = new Presenter(model, view, callbacks)
  return component
}

export default createDateTimePicker
