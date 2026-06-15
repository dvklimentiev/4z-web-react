import UIView from "UIKit/View"
import UIListItemView from "./UIListItemView.js"
import './main.scss'

export default class UIListView extends UIView {
    constructor() {
      super()
      
      this.element = new Element()
      this.items = []
      function Element() {
        let element = document.createElement('div')
        element.classList.add('list-view--component')
  
        let wrap = document.createElement('div')
        wrap.classList.add('wrap')
  
        let list = document.createElement('ul')
        wrap.appendChild(list)
  
        element.appendChild(wrap)
  
        element.insertItem = (view) => {
          list.appendChild(view.element)
        }
        element.clearList = () => {
          list.clear()
        }
        return element
      }
    }
    reload() {
      this.element.clearList()
      this.items.forEach((it) => {
        this.element.insertItem(it)
      })
    }
    insertItem(v) {
      let bound = this
      if (v instanceof UIListItemView) {
        bound.items.push(v)
        v.on('select', (e) => {
          bound.unactive()
          v.active()
          bound.emit('select', { target: v })
        })
        bound.reload()
        return v
      } else return null
    }
    get(id) {
      if (id in this.items) return this.items[id]
      else return null
    }
    unactive() {
      this.items.forEach((it) => {
        it.unactive()
      })
    }
}