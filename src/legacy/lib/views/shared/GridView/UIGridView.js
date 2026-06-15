import UIView from "UIKit/View"
import UIGridHeaderRowView from "./UIGridHeaderRowView.js"
import UIGridRowView from "./UIGridRowView.js"

import './main.scss'

export default class UIGridView extends UIView {
    constructor(columns) {
      super()
      
      let bundle = this
      bundle.sorting = null
      bundle.columns = columns
      bundle.rows = []
  
      bundle.onPickCell = (e) => {
        return true
      }; //"cell.pick"
      bundle.onSelectCell = (e) => {
        return true
      }; //"cell.select"
      bundle.onChangeCell = (e) => {
        return true
      }; //"cell.change"
      bundle.onSelectRow = (e) => {
        return true
      }; //"row.select"
      bundle.onSelectColumn = (e) => {
        return true
      }; //"column.select"
  
      bundle.on('cell.pick', bundle.onPickCell)
      bundle.on('cell.select', bundle.onSelectCell)
      bundle.on('cell.change', bundle.onChangeCell)
      bundle.on('row.select', bundle.onSelectRow)
      bundle.on('column.select', bundle.onSelectColumn)
  
      bundle.element = new Element()
      function Element() {
        let element = document.createElement('table')
        element.classList.add('grid-table')
  
        let head = document.createElement('thead')
        let headRow = new UIGridHeaderRowView(bundle.columns)
        let tbody = document.createElement('tbody')
  
        element.appendChild(head)
        element.appendChild(tbody)
        head.addSubView(headRow)
  
        element.addRow = function (row) {
          return element.tBodies[0].appendChild(row)
        }
  
        element.isScrollTop = function () {
          return element.tBodies[0].scrollHeight > element.tBodies[0].clientHeight && element.tBodies[0].scrollTop === 0
        }
        element.isScrollEnd = function () {
          return (
            element.tBodies[0].scrollHeight > element.tBodies[0].clientHeight &&
            element.tBodies[0].scrollHeight - element.tBodies[0].scrollTop === element.tBodies[0].clientHeight
          )
        }
        element.list = function () {
          return Array.from(tbody.childNodes)
        }
        element.clear = function () {
          element.list().forEach((_row) => _row.remove())
        }
        element.tBodies[0].addEventListener('scroll', function (e) {
          if (element.isScrollEnd()) bundle.emit('scrollend', true)
          if (element.isScrollTop()) bundle.emit('scrolltop', true)
        })
        headRow.on('sort', (e) => {
          handleSortRows(e)
        })
        return element
      }
      function handleSortRows(e) {
        if (!(e instanceof Object)) return
        try {
          bundle.sorting = e
          console.log('sorting', e)
          let index = typeof e.index === 'number' ? e.index : 0
          let _arr = bundle.rows
          if (e.value === 'down') {
            _arr.sort((rowA, rowB) => {
              return rowA.cells[index].value > rowB.cells[index].value ? 1 : -1
            })
          } else if (e.value === 'up') {
            _arr.sort((rowA, rowB) => {
              return rowA.cells[index].value < rowB.cells[index].value ? 1 : -1
            })
          }
        } catch (err) {
          console.error(err)
          return
        }
        bundle.reload()
      }
  
      Object.seal(bundle)
    }
    addRow() {
      let bundle = this
      let row = new UIGridRowView(bundle.columns)
      row.on('select', (e) => {
        bundle.emit('row.select', { row: [bundle.rows.indexOf(row)], target: row })
      })
      row.on('cell.select', (e) => {
        bundle.emit('cell.select', e)
      })
      row.on('cell.change', (e) => {
        bundle.emit('cell.change', e)
      })
      row.on('cell.pick', (e) => {
        bundle.emit('cell.pick', e)
      })
      bundle.rows.push(row)
      bundle.reload()
      return row
    }
    reload() {
      let bundle = this
      bundle.element.tBodies[0].clear()
      if (bundle.rows instanceof Array) {
        bundle.rows.forEach((row, i) => {
          bundle.element.tBodies[0].appendChild(row.element)
          row.num = i + 1
        })
      }
    }
    addRows(n) {
      for (let i = 0; i <= n; i++) this.addRow()
    }
    clear() {
      let bundle = this
      if (bundle.rows) bundle.rows.forEach((row) => row.clear())
    }
    removeAll() {
      let bundle = this
      bundle.rows = []
      bundle.element.tBodies[0].clear()
    }
    remove(index) {
      let bundle = this
      if (index in bundle.rows) bundle.rows.splice(index, 1)
      bundle.reload()
    }
    get data() {
      let bundle = this
      let result = []
      if (bundle.rows instanceof Array) {
        bundle.rows.forEach((row) => {
          if (row instanceof UIGridRowView) result.push(row.data)
        })
      }
      return result
    }
    set data(val) {
      if (!(val instanceof Array)) return
      let bundle = this
      bundle.removeAll()
      let cols = Object.keys(bundle.columns)
      val.forEach((it) => {
        let row = bundle.addRow()
        row.data = it
      })
    }
  }