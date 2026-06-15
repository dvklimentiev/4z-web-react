import { GDate } from '@/helpers/ui/index.js'
import UIView from "UIKit/View"
import UIConsoleCommandLine from './UIConsoleCommandLine.js'
import Preferences from 'Lib/preferences/index.js'
import { GChartRes } from '../../model/res'
import './console.scss'

export default class UIChartConsole extends UIView {
  constructor() {
    super()
    
    let bound = this
    bound.element = createElement()

    function createElement() {
      let el = document.createElement('div')
      el.classList.add('chart-console--wrap')

      let logView = document.createElement('div')
      logView.classList.add('chart-console--log-view')

      let commmandLine = new UIConsoleCommandLine()
      commmandLine.on('update', (e) => {
        bound.emit('command', e.data)
      })
      commmandLine.on('think', (e) => {
        commmandLine.thinkmenu(GChartRes.Thinker.result.default[Preferences.G_LOC], e && e.target ? e.target : null)
      })

      el.appendChild(logView)
      el.appendChild(commmandLine.element)
      el.appendRow = function (level, string, state) {
        let item = createLogRow(level, null, string, state)
        logView.appendChild(item)
        el.scrollEnd()
      }
      el.appendTable = function (arr) {
        let item = createLogTable(arr)
        logView.appendChild(item)
        el.scrollEnd()
      }
      el.appendLink = function (tag, node, state) {
        let link = createNodeLink(node)
        let item = createLogRow(tag, null, link, state)
        logView.appendChild(item)
        el.scrollEnd()
        link.addEventListener('mouseenter', (e) => {
          bound.emit('enter', node)
        })
        link.addEventListener('mouseleave', (e) => {
          bound.emit('leave', node)
        })
        link.addEventListener('click', (e) => {
          bound.emit('select', node)
        })
      }
      el.scrollEnd = function () {
        logView.scrollTop = logView.scrollHeight
      }

      return el
    }
    function createLogRow(level, time, obj, status) {
      let item = document.createElement('div')
      item.classList.add('chart-console--log-item')
      let elLevel = document.createElement('div')
      elLevel.classList.add('chart-console--log-item--level')
      let elTime = document.createElement('div')
      elTime.classList.add('chart-console--log-item--time')
      let elContent = document.createElement('div')
      elContent.classList.add('chart-console--log-item--content')
      let elStatus = document.createElement('div')
      elStatus.classList.add('chart-console--log-item--status')

      item.appendChild(elLevel)
      item.appendChild(elTime)
      item.appendChild(elContent)
      item.appendChild(elStatus)

      item.configure = (level, time, obj, status) => {
        elLevel.innerText = level
        elTime.innerText = time ? time : GDate.formatDateTime(new Date())

        if (typeof status == 'boolean') {
          if (status) {
            elStatus.innerText = '[OK]'
            elStatus.classList.remove('__error')
            elStatus.classList.add('__success')
          } else {
            elStatus.innerText = '[FAIL]'
            elStatus.classList.remove('__success')
            elStatus.classList.add('__error')
          }
        } else if (typeof status == 'string') {
          elStatus.innerText = status
          elStatus.classList.remove('__error')
          elStatus.classList.remove('__success')
        }
        if (typeof obj == 'string') {
          elContent.innerHTML = obj
        } else if (obj instanceof HTMLElement) {
          elContent.appendChild(obj)
        }
      }

      item.configure(level, time, obj, status)
      return item
    }
    function createLogTable(arr) {
      function createHead(arr) {
        let header = document.createElement('thead')
        header.classList.add('chart-console--log-table--theader')
        let row = document.createElement('tr')
        header.appendChild(row)
        arr.forEach((it) => {
          let th = document.createElement('th')
          row.appendChild(th)
          th.innerHTML = it
        })
        return header
      }
      function createRow(arr) {
        let row = document.createElement('tr')
        row.classList.add('chart-console--log-table--row')
        arr.forEach((it) => {
          let th = document.createElement('td')
          row.appendChild(th)
          th.innerHTML = it
        })
        return row
      }

      let item = document.createElement('div')
      item.classList.add('chart-console--log-item')

      let table = document.createElement('table')
      table.classList.add('chart-console--log-table')

      item.appendChild(table)

      if (arr.length > 0) {
        let header = createHead(arr[0])
        table.appendChild(header)
        arr.splice(0, 1)

        let tbody = document.createElement('tbody')
        tbody.classList.add('chart-console--log-tbody')
        table.appendChild(tbody)

        arr.forEach((it) => {
          let row = createRow(it)
          table.appendChild(row)
        })
      }

      return item
    }
    function createNodeLink(node) {
      let link = document.createElement('a')
      link.setAttribute('href', 'javascript:void(0);')
      link.innerHTML = node.type + ' [' + node.parameters['name'].value + ']'
      return link
    }
  }
  log(tag, obj, state) {
    this.element.appendRow(tag, obj, state)
  }
  table(arr) {
    this.element.appendTable(arr)
  }
  link(tag, node, state) {
    this.element.appendLink(tag, node, state)
  }
}
