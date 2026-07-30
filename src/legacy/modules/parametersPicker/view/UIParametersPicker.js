import UISplitView from 'UIKit/SplitView/UISplitView.js'
import UIListItemView from 'UIKit/ListView/UIListItemView.js'
import UIListView from 'UIKit/ListView/UIListView.js'
import UIEmptyResultView from 'UIKit/EmptyResultView/UIEmptyResultView.js'
import UIEquipmentParametersTable from 'UI/equipment/EquipmentParametersTable'

export default class UIParametersPicker extends UISplitView {
  constructor() {
    super({ ratio: 0.3 })
    let bound = this
    bound.sidebar = new UIListView()
    bound.detail = new UIEmptyResultView()
  }
  reload() {
    let bound = this
    bound.emit('reload', null)
  }
  configSidebar(data) {
    let bound = this
    function _addItem(it) {
      let item = bound.sidebar.insertItem(new UIListItemView())
      if (item instanceof UIListItemView) {
        item.title = it.name
        item.subtitle = it.modelName ?? it.model_name
      }
      item.on('select', (e) => {
        bound.sidebar.unactive()
        item.active()
        bound.emit('equipments.select', { target: item, id: it.id })
      })
      return item
    }
    if (data instanceof Array && data.length) data.forEach((it) => _addItem(it))
  }
  configDetail(data) {
    let bound = this
    if (data instanceof Object && Object.keys(data).length) {
      bound.detail = new UIEquipmentParametersTable()
      bound.detail.on('parameters.select', (e) => {
        bound.emit('parameters.select', e)
      })
      bound.detail.data = data
    } else {
      bound.detail = new UIEmptyResultView()
    }
  }
}
