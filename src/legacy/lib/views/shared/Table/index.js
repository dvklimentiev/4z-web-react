import EventEmitter from 'Lib/dispatcher/EventEmitter.js'
import Preferences from 'Lib/preferences/index.js'
import UILink from 'UIKit/Link'
import './main.scss'

export default class UITable {
    static create(options) {
      let events = new EventEmitter()  
      let _node = document.createElement('table')
      _node.classList.add('overview-table')
      _node.on = function (event, listener) {
        events.on(event, listener)
      }
  
      let tHead = document.createElement('thead')
      let tHeadTr = tHead.appendChild(document.createElement('tr'))
      let tBody = document.createElement('tbody')
  
      _node.appendChild(tHead)
      _node.appendChild(tBody)
  
      _node.addRow = function (row) {
        return _node.tBodies[0].appendChild(row)
      }
      _node.lock = function () {
        if (GMain.isElement(_node.tHead.rows[0])) {
          let _cells = Array.from(_node.tHead.rows[0].cells)
          _cells.forEach((_th) => _th.lock())
        }
        return this
      }
      _node.unlock = function () {
        if (GMain.isElement(_node.tHead.rows[0])) {
          let _cells = Array.from(_node.tHead.rows[0].cells)
          _cells.forEach((_th) => _th.unlock())
        }
        return this
      }
      _node.sort = function (e) {
        events.emit('sort', e)
        return this
      }
      _node.isScrollTop = function () {
        return _node.tBodies[0].scrollHeight > _node.tBodies[0].clientHeight && _node.tBodies[0].scrollTop === 0
      }
      _node.isScrollEnd = function () {
        return (
          _node.tBodies[0].scrollHeight > _node.tBodies[0].clientHeight &&
          _node.tBodies[0].scrollHeight - _node.tBodies[0].scrollTop === _node.tBodies[0].clientHeight
        )
      }
      _node.list = function () {
        return Array.from(tBody.childNodes)
      }
      _node.clear = function () {
        this.list().forEach((_row) => _row.remove())
        return this
      }
      _node.tBodies[0].addEventListener('scroll', function (e) {
        if (_node.isScrollEnd()) events.emit('scrollend', true)
        if (_node.isScrollTop()) events.emit('scrolltop', true)
      })
  
      _node.setHead = function (options) {
        Object.keys(options).forEach((id, i) => {
          let _item = options[id]
          let tHeadTh = tHeadTr.appendChild(
            new UITable.hCell({
              index: i,
              caption: _item.caption[Preferences.G_LOC],
              sortable: _item.sortable,
              name: _item.name,
            }),
          )
          tHeadTh.on('change', _handleClearExcept.bind(tHeadTh))
          tHeadTh.on('change', _handleSortRows.bind(this))
        })
        return this
      }
  
      function _handleClearExcept(e) {
        let _arr = tHeadTr.childNodes
        let _current = this
        for (let i = 0; i < _arr.length; i++) {
          let item = _arr[i]
          if (item !== _current) item.clear()
        }
      }
  
      function _handleSortRows(e) {
        _node.sort(e)
      }
  
      if (options instanceof Object) _node.setHead(options)
      return _node
    }
    static row() {
      let _node = document.createElement('tr')
      return _node
    }
    static cell() {
      let _node = document.createElement('td')
      _node.value = undefined
      _node.parts = []
  
      let _wrap = document.createElement('div')
      _wrap.classList.add('td--cell')
      _node.appendChild(_wrap)
      _node.append = function (el) {
        return _wrap.appendChild(el)
      }
      _node.clear = function () {
        Array.from(_wrap.childNodes).map((item) => item.remove())
        this.val(undefined)
      }
      _node.html = function (_html) {
        _wrap.innerHTML = _html
      }
      _node.val = function (val) {
        if (val === undefined) return this.value
        else this.value = val
      }
      return _node
    }
    static hCell(options) {
      let bundle = document.createElement('th')
      bundle.classList.add('th--caption')
      let _lock = false
  
      let _data = {
        name: options instanceof Object && typeof options.name === 'string' ? options.name : undefined,
        id: options instanceof Object && typeof options.id === 'string' ? options.id : undefined,
        sortable: options instanceof Object && typeof options.sortable === 'boolean' ? options.sortable : false,
        caption: options instanceof Object && typeof options.caption === 'string' ? options.caption : undefined,
        value: options instanceof Object && typeof options.value === 'string' ? options.value : 'none',
        index: options instanceof Object && typeof options.index === 'number' ? options.index : undefined,
      }
  
      let ISort = new IColunmSort()
      let events = new EventEmitter()
  
      bundle.on = function (event, listener) {
        events.on(event, listener)
      }
      bundle.on('change', function (e) {})
      bundle.on('change', function (e) {
        if (typeof bundle.onchange === 'function') bundle.onchange(e)
      })
      bundle.onchange = function (e) {
        /** ... */
      }
      bundle.lock = function (e) {
        /** ... */
        _lock = true
      }
      bundle.unlock = function (e) {
        /** ... */
        _lock = false
      }
  
      let _lnkTh = UILink.create({ href: 'javascript:void(0);' })
      _lnkTh.classList.add('th--caption-link')
      if (_data.sortable) {
        _lnkTh.classList.add('th--sorted-link')
        _lnkTh.addEventListener('click', function (e) {
          if (!_lock) bundle.nextMode()
        })
      }
  
      let _spnCaption = document.createElement('span')
      _spnCaption.classList.add('head--caption')
      _spnCaption.innerHTML = _data.caption
  
      let _sortIcon = document.createElement('div')
      _sortIcon.classList.add('head--icon-sort')
      _sortIcon.clear = function () {
        this.classList.remove('arrow--up')
        this.classList.remove('arrow--down')
        this.classList.remove('__active')
      }
      _sortIcon.up = function () {
        this.classList.add('arrow--up')
        this.classList.add('__active')
      }
      _sortIcon.down = function () {
        this.classList.add('arrow--down')
        this.classList.add('__active')
      }
  
      _lnkTh.appendChild(_spnCaption)
      _lnkTh.appendChild(_sortIcon)
  
      bundle.appendChild(_lnkTh)
  
      bundle.nextMode = function () {
        _data.value = ISort.next()
        bundle.setMode(_data.value)
        events.emit('change', _data)
      }
      bundle.clear = function () {
        bundle.setMode(ISort.reset())
      }
      bundle.value = function () {
        return _data.value
      }
      bundle.setMode = function (mode) {
        let __el = _sortIcon
        __el.clear()
  
        switch (mode) {
          case 'up':
            __el.up()
            break
          case 'down':
            __el.down()
            break
          case 'none':
          default:
            break
        }
      }
  
      function IColunmSort() {
        this._cMode = 0
        let arrModes = ['none', 'down', 'up']
        this.next = function () {
          if (arrModes.length && this._cMode < arrModes.length - 1) this._cMode++
          else this._cMode = 0
          return this.mode(this._cMode)
        }
        this.mode = function () {
          return arrModes[this._cMode]
        }
        this.reset = function () {
          this._cMode = 0
          return this.mode(this._cMode)
        }
      }
      return bundle
    }
  }