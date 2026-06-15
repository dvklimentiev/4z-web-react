import UIView from 'UIKit/View'
import ITreeViewDelegate from './ITreeViewDelegate.js'
import UITreeSectionCell from './UITreeSectionCell.js'
import UITreeItemCell from './UITreeItemCell.js'
import UISearchControlView from 'UIKit/SearchControlView'

export default class UITreeView extends UIView {
  constructor() {
    super()
    let bound = this
    const { element, UI_List, UI_Search } = new ElementBox()
    bound.delegate = null
    bound.onselect = function (e) {
      /* ... */
    }
    bound.setDelegate = function (val) {
      if (val instanceof ITreeViewDelegate) bound.delegate = val
    }
    bound.on('select', function (e) {
      if (typeof bound.onselect === 'function') bound.onselect(e)
    })
    bound.onreset = function (e) {
      /* ... */
    }
    bound.onaction = function (e) {
      /* ... */
    }
    bound.onselect = function (e) {
      /* ... */
    }
    bound.on('reset', function (e) {
      if (typeof bound.onreset === 'function') bound.onreset(e)
    })
    bound.on('search', function (text) {
      if (bound.delegate instanceof ITreeViewDelegate) {
        bound.delegate.filterNodesAt(bound, [text])
      }
    })
    bound.getNodeAt = function (id) {
      return bound.nodes().find((node) => node.id == id)
    }
    bound.nodes = (res, view) => {
      if (!(res instanceof Array)) res = []
      if (view == undefined) view = UI_List
      let nodes = view.nodes()
      if (nodes instanceof Array)
        nodes.forEach((n) => {
          bound.nodes(res, n)
        })
      if (view instanceof UITreeSectionCell || view instanceof UITreeItemCell)
        res.push(view)
      return res
    }
    bound.insertNode = function (cell) {
      if (cell.parent) {
        let target = bound.getNodeAt(cell.parent)
        if (target) target.addItem(cell)
      } else {
        UI_List.appendChild(cell)
      }
      return cell
    }
    bound.clear = function () {
      UI_List.clear()
    }
    bound.unactivateCells = function () {
      bound.nodes().forEach((it) => {
        it.unactivate()
      })
    }
    bound.select = function (id) {
      if (bound.delegate instanceof ITreeViewDelegate)
        bound.delegate.selectNodeAt(bound, id)
    }
    bound.activateCellAt = function (id) {
      bound.unactivateCells()
      let node = bound.getNodeAt(id)
      if (node) {
        node.activate()
        if (node.parent) bound.openPathAt(node.parent)
      }
    }
    bound.reloadData = function () {
      bound.clear()
      if (bound.delegate instanceof ITreeViewDelegate) {
        let delegate = bound.delegate
        let num = delegate.numberOfNodes()
        for (let position = 0; position < num; position++) {
          let cell = delegate.cellForRowAt(position)
          if (cell instanceof UITreeItemCell) {
            //if (bound.activeCell == position) cell.activate()
            cell.on('select', (e) => {
              delegate.selectNodeAt(bound, cell.id)
            })
          } else if (cell instanceof UITreeSectionCell) {
            cell.on('select', (e) => {
              delegate.selectNodeAt(bound, cell.id)
            })
            cell.on('toggle', (e) => {
              delegate.toggleNodeAt(bound, cell.id)
            })
          }
          bound.insertNode(cell)
        }
      }
    }
    bound.openPathAt = function (id) {
      let node = bound.getNodeAt(id)
      if (node instanceof UITreeSectionCell && !node.isOpen) node.open()
      if (node.parent) bound.openPathAt(node.parent)
    }
    bound.openedNodes = () => {
      let res = []
      bound.nodes().forEach((node) => {
        if (node.isOpen) res.push(node.id)
      })
      return res
    }
    bound.openNodes = (arr) => {
      if (arr instanceof Array) {
        bound.nodes().forEach((node) => {
          if (arr.includes(node.id) && node instanceof UITreeSectionCell)
            node.open()
        })
      }
    }
    bound.element = element

    function ElementBox(data) {
      let element = document.createElement('div')
      element.classList.add('content__left')

      function initResizeWidth(e) {
        e.preventDefault()
        window.addEventListener('mousemove', resizeWidth, false)
        window.addEventListener('mouseup', stopResizeWidth, false)
      }

      function resizeWidth(e) {
        const x = e.clientX - 55
        if (x < 265) return
        if (x > element.parentElement.offsetWidth * 0.4) return
        element.style.width = x + 'px'
        element.nextElementSibling.style.width =
          element.nextElementSibling.offsetLeft +
          element.nextElementSibling.offsetWidth -
          x +
          'px'
        element.nextElementSibling.style.left = x + 'px'
      }

      function stopResizeWidth(e) {
        window.removeEventListener('mousemove', resizeWidth, false)
        window.removeEventListener('mouseup', stopResizeWidth, false)
      }

      const rightResizer = document.createElement('div')
      rightResizer.classList.add('right-resizer')
      rightResizer.addEventListener('mousedown', initResizeWidth, false)

      element.appendChild(rightResizer)

      let _list = new ElementList()
      let searchForm = new UISearchControlView()

      let _elWrap01 = document.createElement('div')
      _elWrap01.classList.add('content-left_search-wrap')
      let _elWrap02 = document.createElement('div')
      _elWrap02.classList.add('content-left_list-wrap')

      element.appendChild(_elWrap01)
      element.appendChild(_elWrap02)

      let UI_Search = _elWrap01.appendChild(searchForm.element) //Форма поиска диалога
      let UI_List = _elWrap02.appendChild(_list) //Список диалогов

      searchForm.on('search', (val) => {
        bound.emit('search', val)
      })
      searchForm.on('change', (val) => {
        bound.emit('search', val)
      })
      searchForm.on('cancel', () => {
        bound.emit('search', '')
      })
      _elWrap02.addEventListener('click', function (e) {
        e.preventDefault()
        if (e.target === this) bound.emit('reset', e)
      })
      _elWrap02.addEventListener('contextmenu', function (e) {
        if (e.target.classList.contains('content-left_list-wrap')) {
          bound.delegate.selectNodeAt(bound, null, e)
        }
        e.preventDefault()
      })

      return { element, UI_List, UI_Search }
    }
    function ElementList() {
      let UI_Element_Bound = document.createElement('ul')
      UI_Element_Bound.classList.add('objects-list')

      UI_Element_Bound.nodes = () => {
        return Array.from(UI_Element_Bound.childNodes)
      }

      return UI_Element_Bound
    }
  }
}
