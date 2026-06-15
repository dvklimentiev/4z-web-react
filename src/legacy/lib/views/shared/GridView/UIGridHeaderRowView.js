
import UIView from "UIKit/View"
import UIGridMainCellView from './UIGridMainCellView.js'
import UIGridCellView from './UIGridCellView.js'
import Preferences from 'Lib/preferences'
import UIGridHeaderCellView from './UIGridHeaderCellView.js'

import './main.scss'

export default class UIGridHeaderRowView extends UIView {
    constructor(columns) {
      super()
      let bound = this
      bound.columns = columns
      bound.cells = []
  
      bound.onsort = (e) => {
        return true
      }
  
      bound.on('sort', bound.onsort)
  
      bound.element = new Element()
      function Element() {
        let element = document.createElement('tr')
        element.classList.add('grid-table--header-row')
        element.addSubview = (v) => {
          if (v instanceof UIView) {
            element.appendChild(v.element)
          }
        }
        return element
      }
      bound.configure()
    }
    add(v) {
      let bound = this
      if (v instanceof UIGridCellView) {
        if (v instanceof UIGridHeaderCellView) {
          v.on('change', _handleClearExcept)
          v.on('change', _handleSortRows)
          function _handleClearExcept(e) {
            bound.cells.forEach((cell) => {
              if (cell instanceof UIGridHeaderCellView && cell !== v) cell.reset()
            })
          }
          function _handleSortRows(e) {
            bound.emit('sort', e)
          }
        }
        bound.cells.push(v)
        bound.reload()
      }
    }
    configure() {
      let bound = this
      bound.add(new UIGridMainCellView())
  
      Object.keys(bound.columns).forEach((id, i) => {
        let item = bound.columns[id]
        let cell = new UIGridHeaderCellView({
          index: i + 1,
          caption: item.caption[Preferences.G_LOC],
          sortable: item.sortable,
          name: item.name,
        })
        bound.add(cell)
        bound.element.addSubView(cell)
      })
    }
    reload() {
      let bound = this
      bound.element.clear()
      if (bound.cells instanceof Array) {
        bound.cells.forEach((cell, i) => {
          bound.element.addSubview(cell)
        })
      }
    }
    clear() {
      let bound = this
      bound.cells = []
      bound.element.clear()
    }
}