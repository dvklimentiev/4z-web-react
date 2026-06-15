import UIView from 'UIKit/View'
import UIRefresher from 'UIKit/Refresher'
import UITableEditedCols from 'UIKit/TableEditedCols'
import UITableArchiveParameterItem from './UITableArchiveParameterItem'

import Tooltip from 'UIKit/ToolTip'

import '../main.scss'

export default class UITableArchiveParametersView extends UIView {
  constructor() {
    super()
    this.onChangeCol = null
    this.onDeleteCol = null
    this.onAddCol = null
    this.rows = []
    this.element = document.createElement('div')
    this.element.append(
      UITableEditedCols.create({
        time: {
          index: 0,
          name: 'time',
          caption: { ru: 'Время', en: 'Time scale' },
        },
      })
    )
    this.element.firstChild.classList.add('parameters-list')
    this.element.firstChild.on('sort', (e) => {
      this.sort(e)
    })

    this.refresher = new UIRefresher()
    this.refresher.beginRefresh()
    this.element.addSubView(this.refresher)
  }
  beginRefresh() {
    let _bound = this
    _bound.refresher.beginRefresh()
  }
  endRefresh() {
    let _bound = this
    _bound.refresher.endRefresh()
  }
  set params(data) {
    const parameters = data.reduce(
      (acc, { name }, i) => {
        acc[name] = {
          index: i + 1,
          name,
          caption: { ru: name, en: name },
        }
        return acc
      },
      {
        time: {
          index: 0,
          name: 'time',
          caption: { ru: 'Время', en: 'Time scale' },
        },
      }
    )
    this.element.innerHTML = ''

    this.element.append(
      UITableEditedCols.create(parameters, {
        onChangeCol: this.onChangeCol,
        onDeleteCol: this.onDeleteCol,
        onAddCol: this.onAddCol,
      })
    )
    this.refresher = new UIRefresher()
    this.refresher.beginRefresh()
    this.element.firstChild.addSubView(this.refresher)
  }
  set data(data) {
    let _bound = this
    // _bound.clear()
    const tooltip = new Tooltip().create('teeeeext')

    data.forEach((item) => {
      const _tabRow = new UITableArchiveParameterItem(item, tooltip)
      _bound.rows.push(_tabRow)
      _bound.fill()
    })
  }
  removeRows() {
    this.rows.forEach((_row) => {
      if (_row.element instanceof HTMLElement) _row.element.remove()
    })
  }
  clear() {
    this.removeRows()
    this.rows = []
  }
  fill() {
    let _bound = this
    _bound.rows.forEach((row) => {
      _bound.element.firstChild.addRow(row.element)
    })
  }
  sort(e) {}
}
