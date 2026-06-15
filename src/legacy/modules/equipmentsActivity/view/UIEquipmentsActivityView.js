import UIView from 'UIKit/View'
import UITreeView from 'UIKit/TreeView/UITreeView.js'
import UIEquipmentSplashScren from './UIEquipmentSplashScren.js'

import './main.scss'

export default class UIEquipmentsActivityView extends UIView {
  constructor() {
    super()
    let bound = this
    function Element() {
      let element = document.createElement('div')
      element.classList.add('tab__content-item')

      let content = document.createElement('div')
      content.classList.add('grv-watch__content-main')

      let master = document.createElement('div')
      master.classList.add('object-box--content-master')

      let slave = document.createElement('div')
      slave.classList.add('object-box--content-slave')

      function initResizeWidth(e) {
        e.preventDefault()
        window.addEventListener('mousemove', resizeWidth, false)
        window.addEventListener('mouseup', stopResizeWidth, false)
      }

      function resizeWidth(e) {
        const x = e.clientX
        if (x < 265) return
        if (x > master.parentElement.offsetWidth * 0.3) return
        master.style.width = x - 55 + 'px'
        master.children[0].style.width = '100%'
        const dx = slave.offsetLeft - x + 55
        slave.style.left = x - 55 + 'px'
        slave.style.width = slave.offsetWidth + dx + 'px'
      }

      function stopResizeWidth(e) {
        window.removeEventListener('mousemove', resizeWidth, false)
        window.removeEventListener('mouseup', stopResizeWidth, false)
      }

      const rightResizer = document.createElement('div')
      rightResizer.classList.add('right-resizer')
      rightResizer.addEventListener('mousedown', initResizeWidth, false)

      master.appendChild(rightResizer)

      element.appendChild(content)
      content.appendChild(master)
      content.appendChild(slave)

      element.setMasterContent = (view) => {
        master.clear()
        master.appendChild(view.element)
        master.appendChild(rightResizer)
        return view
      }
      element.setSlaveContent = (view) => {
        slave.clear()
        slave.appendChild(view.element)
        return view
      }
      return element
    }
    bound.element = new Element()

    let list = new UITreeView()
    bound.list = bound.element.setMasterContent(list)

    bound.empty()
  }
  empty() {
    let bound = this
    let splash = new UIEquipmentSplashScren()
    bound.splash = bound.element.setSlaveContent(splash)
    bound.splash.show()
  }
  show(view) {
    if (this.splash instanceof UIEquipmentSplashScren) this.splash.hide()
    this.element.setSlaveContent(view)
  }
}
