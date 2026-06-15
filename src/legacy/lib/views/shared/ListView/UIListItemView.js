import UIView from "UIKit/View"
import './main.scss'

export default class UIListItemView extends UIView {
    constructor() {
      super()
      let bound = this
      bound.element = new Element()
      function Element() {
        let element = document.createElement('li')
        element.classList.add('item-view--component')
        let content = document.createElement('div')
        content.classList.add('item-content')
        let title = document.createElement('div')
        title.classList.add('item-content--title')
        let subtitle = document.createElement('div')
        subtitle.classList.add('item-content--subtitle')
        let loader = document.createElement('div')
        loader.classList.add('item--loader')
  
        element.appendChild(content)
        content.appendChild(title)
        content.appendChild(subtitle)
        element.appendChild(loader)
  
        element.addEventListener('click', (e) => {
          bound.emit('select', e)
        })
        element.addEventListener('contextmenu', (e) => {
          bound.emit('menu', e)
        })
        element.setTitle = (t) => {
          title.innerText = t
        }
        element.getTitle = (t) => {
          return title.innerText
        }
        element.setSubTitle = (t) => {
          subtitle.innerText = t
        }
        element.getSubTitle = (t) => {
          return subtitle.innerText
        }
        element.active = () => {
          element.classList.add('__active')
        }
        element.unactive = () => {
          element.classList.remove('__active')
        }
        element.loader = (b) => {
          if (!!b) loader.classList.add('__visible')
          else loader.classList.remove('__visible')
        }
        return element
      }
    }
    get title() {
      return this.element.getTitle()
    }
    set title(t) {
      return this.element.setTitle(t)
    }
    get subtitle() {
      return this.element.getSubTitle()
    }
    set subtitle(t) {
      return this.element.setSubTitle(t)
    }
    active() {
      this.element.active()
    }
    unactive() {
      this.element.unactive()
    }
    loader(b) {
      this.element.loader(b)
    }
  }