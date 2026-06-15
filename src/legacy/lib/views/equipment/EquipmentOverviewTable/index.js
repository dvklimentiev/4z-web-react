import UIView from 'UIKit/View'
import UISplitView from 'UIKit/SplitView/UISplitView.js'
import UISchemeDetailViewerView from 'Modules/scheme/view/SchemeDetailViewerView.js'
import Scheme from 'Core/scheme/Scheme.js'
import { GChartRes } from 'Modules/scheme/model/res'
import UIAccordionView from 'UIKit/AccordionView/UIAccordionView.js'
import UITableSensorParametersView from 'UI/sensor/TableSensorParameters/UITableSensorParametersView.js'

class SplitWrapper extends UISplitView {
  constructor(left, right) {
    super({ ratio: 0.3 })
    let bound = this
		bound.sidebar = left
		bound.detail = right 
  }
}

export default class UIEquipmentOverviewTable extends UIView {
  constructor() {
    super()
    this.element = new Element()

    function Element() {
      let element = document.createElement('div')
      element.classList.add('object-overwiev--content')

      let leftPanel = document.createElement('div')
      leftPanel.classList.add('object-overwiev--content-left')
      let rightPanel = document.createElement('div')
      rightPanel.classList.add('object-overwiev--content-right')

      let schemeView = new UISchemeDetailViewerView(GChartRes.elementsLib)
      let paramsOverwiev = new UIAccordionView()

      const wrapper = new SplitWrapper(schemeView, paramsOverwiev)
      element.appendChild(wrapper.element)

      element.loadScheme = (model) => {
        schemeView.load(model)
      }
      element.addSection = (options) => {
        return paramsOverwiev.addSection(options)
      }

      return element
    }
  }
  get scheme() {
    return null
  }
  set scheme(val) {
    if (val instanceof Scheme) this.element.loadScheme(val.model)
  }
  get parameters() {
    return null
  }
  set parameters(rows) {
    if (rows instanceof Object) {
      let bound = this
      Object.keys(rows).forEach((key) => {
        let paramsTable = new UITableSensorParametersView()
        paramsTable.data = rows[key].items
        let section = bound.element.addSection({ caption: rows[key].name })
        section.addSubView(paramsTable)
        section.expand()

        paramsTable.on('select', (e) => {
          bound.emit('parameters.select', e)
        })
      })
    }
  }
}
