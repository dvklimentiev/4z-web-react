import UIView from 'UIKit/View'
import UITable from 'UIKit/Table'
import UIPopupMenu from 'UIKit/PopupMenu'
import './main.scss'

export default class UIParametersProxyItem extends UIView {
  constructor(data) {
    super()
    let _bound = this
    _bound.meta = data

    _bound.cells = []
    _bound.popupmenu = new UIPopupMenu().create({
      0: {
        index: 0,
        type: 'item',
        name: 'edit',
        caption: { ru: 'Редактировать', en: 'Edit' },
        enabled: true,
      },
      1: { index: -1, type: 'selector' },
      2: {
        index: 1,
        type: 'item',
        name: 'remove',
        caption: { ru: 'Удалить', en: 'Remove' },
        enabled: true,
      },
    })
    _bound.popupmenu.on('select', function (e) {
      _bound.emit(e.name, e)
    })

    _bound.element = UITable.row()
    _bound.element.classList.add('parameters-list--item')
    _bound.cells[0] = UITable.cell()
    _bound.cells[1] = UITable.cell()
    _bound.cells[2] = UITable.cell()
    _bound.cells[3] = UITable.cell()

    _bound.element.appendChild(_bound.cells[0])
    _bound.element.appendChild(_bound.cells[1])
    _bound.element.appendChild(_bound.cells[2])
    _bound.element.appendChild(_bound.cells[3])

    _bound.element.addEventListener('click', (e) => {
      _bound.popupmenu.show(e)
    })
    if (data) this.configure(data)
  }
  configure(data) {
    let _bound = this

    _bound.cells[0].clear()
    _bound.cells[1].clear()
    _bound.cells[2].clear()
    _bound.cells[3].clear()

    let lblId = document.createElement('span')
    lblId.classList.add('gwf_param-item--id')
    let lblName = document.createElement('span')
    lblName.classList.add('gwf_param-item--name')
    let lblType = document.createElement('span')
    lblType.classList.add('gwf_param-item--type')
    let lblParameter = document.createElement('span')
    lblParameter.classList.add('gwf_param-item--poperty')

    _bound.cells[0].val(data.parameterId)
    _bound.cells[1].val(data.name)
    _bound.cells[2].val(data.type)
    _bound.cells[3].val(data.parameter)

    lblId.innerText = data.numbering
    lblName.innerText = data.name
    lblType.innerText = data.type
    lblParameter.innerText = data.parameter

    _bound.cells[0].append(lblId)
    _bound.cells[1].append(lblName)
    _bound.cells[2].append(lblType)
    _bound.cells[3].append(lblParameter)
  }
}
