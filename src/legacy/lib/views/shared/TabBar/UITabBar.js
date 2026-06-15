import UIView from 'UIKit/View'
import UITabBarItem from './UITabBarItem.js'
import './main.scss'

export default class UITabBar extends UIView {
    constructor(n) {
      super()
      let _bound = this
      _bound._items = []
      _bound.element = document.createElement('div')
      _bound.element.classList.add('gwf_tab-bar')
      let container = document.createElement('div')
      container.classList.add('gwf_tab-bar--container')
      _bound.element.appendChild(container)
      for (let i = 0; i < n; i++) {
        let _item = new UITabBarItem()
        _item.onclick = (e) => {
          this.select(i)
        }
        _bound._items.push(_item)
        container.appendChild(_item.element)
      }
    }
    select(index) {
      this._items.forEach((_it, i, _arr) => {
        if (i == index) _it.active(true)
        else _it.active(false)
      })
      if (this.getItem(index) !== null) this.getItem(index)
      this.emit('select', { index: index })
    }
    getItem(index) {
      return this._items[index] instanceof UITabBarItem ? this._items[index] : null
    }
}