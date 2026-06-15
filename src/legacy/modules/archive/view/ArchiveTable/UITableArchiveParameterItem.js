import UITable from 'UIKit/TableEditedCols'
import '../main.scss'

export default class UITableArchiveParameterItem {
  constructor(data, tooltip) {
    let _bound = this
    _bound.meta = data
    _bound.cells = []
    _bound.onselect = (e) => {
      /* ... */
    }
    _bound.element = UITable.row()
    _bound.element.classList.add('parameters-list--item')
    data.forEach((val, i) => {
      _bound.cells[i] = UITable.cell()
      _bound.element.appendChild(_bound.cells[i])

      if (i === 0) {
        _bound.cells[i].addEventListener('mouseover', (e) => {
          tooltip.show(e, new Intl.DateTimeFormat('en-US', {
            day: '2-digit',
            month: '2-digit',
            year: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          }).format(val))
        })
        _bound.cells[i].addEventListener('mouseleave', () => {
          tooltip.hide()
          tooltip.remove()
        })
      }
      const value =
        i === 0
          ? new Intl.DateTimeFormat('en-US', {
              hour: 'numeric',
              minute: 'numeric',
              second: 'numeric',
              hour12: false,
            }).format(val)
          : val
      const html = `<span style="margin-left: 6px;">${value}</span>`
      _bound.cells[i].html(html)
    })
  }
  configure(data) {
    let _bound = this
  }
}
