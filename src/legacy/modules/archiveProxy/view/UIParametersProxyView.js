import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import UITable from 'UIKit/Table'
import UIButton from 'UIKit/Button'
import Preferences from 'Lib/preferences/index.js'
import GRes from 'GRes'
import './main.scss'
import UIParametersProxyItem from './UIParametersProxyItem'

export default class UIParametersProxyView extends UIUserFormView {
  constructor() {
    super()
    let bound = this
    this.rows = []
    this.table = UITable.create({
      numbering: {
        name: 'numbering',
        caption: { ru: 'Нумерация', en: 'Order' },
      },
      name: {
        name: 'name',
        caption: { ru: 'Название', en: 'Name' },
      },
      type: {
        name: 'type',
        caption: { ru: 'Тип', en: 'Type' },
      },
      parameter: {
        name: 'parameter',
        caption: { ru: 'Параметр', en: 'Parameter' },
      },
    })

    let btnAdd = UIButton.Add({ caption: GRes.Button.Add[Preferences.G_LOC] })
    let btnSave = UIButton.Ok({ caption: GRes.Button.Save[Preferences.G_LOC] })
    let wrap = document.createElement('div')
    wrap.classList.add('grid__wrap')
    wrap.appendChild(this.table)

    bound.body.appendChild(wrap)
    bound.footer.appendChild(btnAdd)
    bound.footer.appendChild(btnSave)
    bound.footer.style.justifyContent = 'space-between'
    bound.footer.style.display = 'flex'
    bound.footer.style.height = '56px'

    btnSave.addEventListener('click', (e) => {
      bound.emit('save')
    })
    btnAdd.addEventListener('click', (e) => {
      bound.emit('edit', null)
    })
  }
  set data(data) {
    let _bound = this
    _bound.clear()
    data.forEach((item) => {
      const _tabRow = new UIParametersProxyItem(item)
      _tabRow.on('edit', (e) => {
        _bound.emit('edit', item.numbering)
      })
      _tabRow.on('remove', (e) => {
        _bound.emit('remove', item.numbering)
      })
      _bound.rows.push(_tabRow)
      _bound.fill()
    })
  }
  removeRows() {
    this.rows.forEach((_row) => {
      if (_row.element instanceof HTMLElement) _row.element.remove()
    })
  }
  fill() {
    let _bound = this
    _bound.rows.forEach((row) => {
      _bound.table.addRow(row.element)
    })
  }
  clear() {
    this.removeRows()
    this.rows = []
  }
}
