import UIView from "UIKit/View"
import UIPictureToolsItem from "./UIPictureToolsItem.js"
import './tools.scss'

export default class UIPictureToolsSection extends UIView {
  constructor(settings, locale) {
    super()
    
    let bound = this
    bound.items = []

    bound.element = new ElementForm()

    function ElementForm(text) {
      let element = document.createElement("div")
      element.classList.add("picture-tools--section")

      let header = document.createElement("div")
      header.classList.add("section--header")

      let caption = document.createElement("div")
      caption.classList.add("section--header-caption")

      let body = document.createElement("div")
      body.classList.add("section--body")

      header.appendChild(caption)
      element.appendChild(body)
      element.appendChild(header)


      element.append = function (el) {
        body.appendChild(el)
      }

      element.configure = (settings, locale) => {
        if (settings instanceof Object) {
          if (settings.caption instanceof Object) caption.innerText = settings.caption[locale]
        }
      }
      return element
    }

    if (settings) this.configure(settings, locale)
  }
  configure(settings, locale) {
    if (typeof locale !== "string") locale = "en"
    this.element.configure(settings, locale)
  }
  set caption(text) {
    this.element.setCaption(text)
  }
  addItem(item, pos) {
    if (item instanceof UIPictureToolsItem) {
      if (typeof pos == "number") this.items.splice(pos, 0, item)
      else this.items.push(item)
      this.refresh()
      return item
    } else {
      return null
    }
  }
  refresh() {
    if (this.items instanceof Array) {
      this.items.forEach(it => {
        this.element.append(it.element)
      })
    }
  }
}