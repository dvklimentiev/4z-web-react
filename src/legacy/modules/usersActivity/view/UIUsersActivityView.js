import GRes from 'GRes'
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'

import { GMain } from '@/helpers/ui'
import UISearchControlView from 'UIKit/SearchControlView'
import UITable from 'UIKit/Table'
import UIButton from 'UIKit/Button'
import Preferences from 'Lib/preferences/index.js'
import UIPopupMenu from 'UIKit/PopupMenu'
import UIUserItemView from './UIUserItemView.js'

export default function UIUsersActivityView() {
  let UI_Bound = this
  let UI_Events = new EventEmitter()

  function __constructor(data) {
    UI_Bound.rows = []
    UI_Bound.sorting = {}
    UI_Bound.on = function (event, callback) {
      UI_Events.on(event, callback)
    }

    UI_Bound.oncreate = function () {
      /* ... */
    }
    UI_Bound.onselect = function () {
      /* ... */
    }
    UI_Bound.on('create', function (e) {
      if (typeof UI_Bound.oncreate === 'function') UI_Bound.oncreate(e)
    })
    UI_Bound.on('select', function (e) {
      if (typeof UI_Bound.onselect === 'function') UI_Bound.onselect(e)
    })
    UI_Bound.setAccess = function (access) {
      /* ... */
    }

    UI_Bound.element = new UI_ElementBox()

    UI_Bound.on('search', _handleSearchRows.bind(UI_Bound))
    UI_Bound.on('sort', _handleSortRows.bind(UI_Bound))

    UI_Bound.fill = function (rows) {
      this.removeRows()
      rows.forEach((item) => {
        this.element.addRow(item)
      })
    }
    UI_Bound.addRow = function (data) {
      let _item = new UIUserItemView(data)
      UI_Bound.rows.push(UI_Bound.element.addRow(_item.element))
      if (!GMain.isObjectEmpty(this.sorting)) UI_Events.emit('sort', this.sorting)

      _item.onselect = function (e) {
        UI_Events.emit('select', e)
      }

      _item.popupmenu = new UIPopupMenu().create(GRes.User.popupmenu.items)
      _item.popupmenu.on('select', function (e) {
        UI_Events.emit('command', { index: e.index, data: data, target: _item })
      })

      _item.on('contextmenu', function (e) {
        _item.popupmenu.show(e)
      })

      return _item
    }
    UI_Bound.removeRows = function () {
      for (let i = 0; i < UI_Bound.rows.length; i++) {
        if (GMain.isElement(UI_Bound.rows[i])) UI_Bound.rows[i].remove()
      }
    }
    UI_Bound.clear = function () {
      UI_Bound.removeRows()
      UI_Bound.rows = []
      UI_Bound.sorting = {}
    }
    function _handleSortRows(e) {
      if (GMain.isObjectEmpty(e)) return
      let UI_Bound = this
      UI_Bound.sorting = e
      let _index = e instanceof Object && typeof e.index === 'number' ? e.index : 0
      let _arrRows = UI_Bound.rows
      if (e.value === 'down') {
        _arrRows.sort((rowA, rowB) => (rowA.cells[_index].val() > rowB.cells[_index].val() ? 1 : -1))
      } else if (e.value === 'up') {
        _arrRows.sort((rowA, rowB) => (rowA.cells[_index].val() < rowB.cells[_index].val() ? 1 : -1))
      }

      UI_Bound.fill(_arrRows)
    }
    function _handleSearchRows(s) {
      let UI_Bound = this
      if (s.length) {
        for (let i = 0; i < UI_Bound.rows.length; i++) {
          let _row = UI_Bound.rows[i].innerHTML.toLowerCase()
          if (~_row.indexOf(s.toLowerCase())) UI_Bound.rows[i].style.display = 'flex'
          else UI_Bound.rows[i].style.display = 'none'
        }
      } else {
        for (var i = 0; i < UI_Bound.rows.length; i++) {
          UI_Bound.rows[i].style.display = 'flex'
        }
      }
    }
  }

  __constructor()

  function UI_Tools() {
    var pnlTools = document.createElement('div')
    pnlTools.classList.add('grv-watch__panel-tools')
    return pnlTools
  }

  function UI_ElementBox() {
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('tab__content-item')

    let tabContentMain = document.createElement('div')
    tabContentMain.classList.add('grv-watch__content-main')

    let tabContentWrap = document.createElement('div')
    tabContentWrap.classList.add('grv-watch__tab-content--wrap')
    tabContentMain.appendChild(tabContentWrap)
    let tabControlWrap = document.createElement('div')
    tabControlWrap.classList.add('grv-watch__tab-control--wrap')
    tabContentWrap.appendChild(tabControlWrap)

    let lblTitle = document.createElement('div')
    lblTitle.classList.add('grv-watch__tab-content--title')
    //lblTitle.innerHTML = GRes.Tab.user.name[Preferences.G_LOC]

    tabControlWrap.appendChild(lblTitle)

    let bSearch = document.createElement('div')
    bSearch.classList.add('grv-watch__form-search--wrap')
    let searchForm = new UISearchControlView()
    searchForm.on('search', (val) => {
      UI_Events.emit('search', val)
    })
    searchForm.on('change', (val) => {
      UI_Events.emit('search', val)
    })
    searchForm.on('cancel', () => {
      UI_Events.emit('search', '')
    })
    bSearch.appendChild(searchForm.element)

    tabControlWrap.appendChild(bSearch)

    let UI_UserList = new UITable.create(GRes.User.list)
    UI_UserList.classList.add('users-list')

    UI_UserList.on('sort', (e) => UI_Events.emit('sort', e))

    let tableWrap = document.createElement('div')
    tableWrap.classList.add('grv-watch__table--wrap')
    tableWrap.classList.add('_h100-30')

    tabContentWrap.appendChild(tableWrap)
    tableWrap.appendChild(UI_UserList)

    let UI_ToolBox = new UI_Tools()
    var btnAdd = UIButton.Add({ caption: GRes.Operator.create[Preferences.G_LOC] })
    btnAdd.onclick = function (e) {
      UI_Events.emit('create', e)
    }

    UI_ToolBox.appendChild(btnAdd)
    tabContentMain.appendChild(UI_ToolBox)

    UI_Element_Bound.appendChild(tabContentMain)

    UI_Element_Bound.addRow = function (row) {
      return UI_UserList.addRow(row)
    }
    UI_Element_Bound.clear = function () {
      UI_UserList.clear()
    }
    UI_Element_Bound.list = function () {
      return UI_UserList.list()
    }

    return UI_Element_Bound
  }
}
