import UIView from "UIKit/View"
import UIGridBeforeCellView from "./UIGridBeforeCellView.js"
import UIGridCellView from "./UIGridCellView.js"
import UIGridInputCellView from './UIGridInputCellView.js'
import UIGridInputPickCellView from './UIGridInputPickCellView.js'
import './main.scss'

export default class UIGridRowView extends UIView {
    constructor(columns) {
      super()
      
      let bound = this
      bound.columns = columns
      bound.cells = []
  
      bound.element = new Element()
      function Element() {
        let element = document.createElement('tr')
        element.classList.add('grid-table--row')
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
        v.on('select', (e) => {
          bound.emit('cell.select', e)
        })
        v.on('change', (e) => {
          bound.emit('cell.change', e)
        })
        v.on('pick', (e) => {
          bound.emit('cell.pick', e)
        })
        bound.cells.push(v)
        bound.reload()
      }
    }
    reload() {
      let bound = this
      if (bound.cells instanceof Array) {
        bound.cells.forEach((cell, i) => {
          bound.element.addSubview(cell)
        })
      }
    }
    clear() {
      let bound = this
      if (bound.cells instanceof Array) bound.cells.forEach((cell) => (cell.value = null))
    }
    configure() {
      let bound = this
      let beforeCell = new UIGridBeforeCellView()
      bound.add(beforeCell)
      beforeCell.on('select', (e) => bound.emit('select', e))
  
      Object.keys(bound.columns).forEach((id, i) => {
        let item = bound.columns[id]
        let cell = null
        switch (item.type) {
          case 'input':
            cell = new UIGridInputCellView()
            break
          case 'picker':
            cell = new UIGridInputPickCellView()
            break
          case 'cell':
          default:
            cell = new UIGridCellView()
            break
        }
        if (cell) bound.add(cell)
      })
      return this
    }
    get num() {
      let bound = this
      if (bound.cells instanceof Array) {
        return bound.cells[0] instanceof UIGridCellView ? bound.cells[0].value : null
      }
      return null
    }
    set num(val) {
      let bound = this
      if (isNaN(parseInt(val))) return
      if (bound.cells instanceof Array && bound.cells[0] instanceof UIGridCellView) {
        bound.cells[0].value = parseInt(val)
      }
    }
    get data() {
      let bound = this
      let res = {}
      let cols = Object.keys(bound.columns)
      if (bound.cells instanceof Array)
        bound.cells.forEach((cell, i, arr) => {
          if (i !== 0 && cell instanceof UIGridCellView) {
            if (i - 1 in cols) res[cols[i - 1]] = cell.value
          }
        })
      return res
    }
    set data(val) {
      if (!(val instanceof Object)) return
      let bound = this
      //bound.clear()
      let cols = Object.keys(bound.columns)
      Object.keys(val).forEach((key) => {
        let index = cols.indexOf(key)
        if (~index && index + 1 in bound.cells) bound.cells[index + 1].value = val[key]
      })
    }
}