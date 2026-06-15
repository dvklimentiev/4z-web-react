
import UIView from "UIKit/View"
import './main.scss'

export default class UIAccordionSectionView extends UIView {
    constructor(options) {
      super()
      this.element = Element()
      function Element() {
        let element = document.createElement('div')
        element.classList.add('gwf_ac-table--section')
  
        let header = document.createElement('div')
        header.classList.add('gwf_ac-table--section-header')
        let icon = document.createElement('div')
        icon.classList.add('gwf_section-header--icon')
        let caption = document.createElement('div')
        caption.classList.add('gwf_section-header--caption')
        let toggle = document.createElement('div')
        toggle.classList.add('gwf_section-header--toggle')
  
        header.appendChild(icon)
        header.appendChild(caption)
        header.appendChild(toggle)
  
        let body = document.createElement('div')
        body.classList.add('gwf_ac-table--section-body')
        element.appendChild(header)
        element.appendChild(body)
  
        toggle.addEventListener('click', (e) => {
          element.toggleAttribute('open')
        })
  
        element.setCaption = (t) => {
          if (typeof t == 'string') caption.innerHTML = t
          else caption.innerHTML = '-'
        }
        element.addSubView = (v) => {
          if (v instanceof UIView) {
            body.appendChild(v.element)
          } else if (v instanceof HTMLElement) {
            body.appendChild(v)
          }
        }
        element.open = () => {
          element.setAttribute('open', '')
        }
        element.close = () => {
          element.removeAttribute('open')
        }
        return element
      }
      this.configure(options)
    }
    configure(options) {
      if (options instanceof Object && typeof options.caption == 'string') this.element.setCaption(options.caption)
      else this.element.setCaption(null)
    }
    addSubView(v) {
      this.element.addSubView(v)
    }
    collapse() {
      this.element.close()
    }
    expand() {
      this.element.open()
    }
  }
  