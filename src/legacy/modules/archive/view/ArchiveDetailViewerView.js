import UIView from 'UIKit/View'
import UISplitView from 'UIKit/SplitView/UISplitView.js'
import UIStaticGraphView from './UIStaticGraphView'
import UIArchiveTable from './ArchiveTable/UITableArchiveParameterView.js'
import './main.scss'

class SplitWrapper extends UISplitView {
  constructor(left, right) {
    super({ ratio: 0.3 })
    let bound = this
    bound.sidebar = left
    bound.detail = right
  }
}

export default class UIArchiveDetailViewerView extends UIView {
  constructor() {
    super()
    let bound = this
    bound.table = new UIArchiveTable()
    bound.chart = new UIStaticGraphView()
    bound.element = createElement()

    function createElement() {
      let element = document.createElement('div')
      element.classList.add('archive-dataset')

      const wrapper = new SplitWrapper(bound.table, bound.chart)
      element.appendChild(wrapper.element)
      bound.chart.mount()
      return element
    }
  }

  set data(data) {
    this.table.data = data

    this.table.on('select', (e) => {
      bound.emit('parameters.select', e)
    })
    // })
  }

  load(model) {}
}
