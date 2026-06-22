import UIView from "UIKit/View"
import VPath from "../../model/VPath.js"
import UIPictureToolsItem from "./UIPictureToolsItem.js"
import UIPictureToolsSection from "./UIPictureToolsSection.js"
import UIPictureToolsItemInput from "./UIPictureToolsItemInput.js"
import UIPictureToolsItemButtom from "./UIPictureToolsItemButtom.js"
import './tools.scss'

export default class UIPictureTools extends UIView {
  constructor(list, locale) {
    super()
    
    let bound = this
    bound.sections = []

    bound.element = new ElementForm()

    function ElementForm() {
      let element = document.createElement("div")
      element.classList.add("picture-tools--wrap")
      return element
    }
    bound.configure(list, locale)
  }
  addSection(section, pos) {
    if (section instanceof UIPictureToolsSection) {
      if (typeof pos == "number") this.sections.splice(pos, 0, section)
      else this.sections.push(section)
      this.refresh()
      return section
    } else {
      return null
    }
  }
  addItem(section, item, pos) {
    if (item instanceof UIPictureToolsItem) {
      if (typeof section == "number" && this.sections[section] instanceof UIPictureToolsSection) {
        this.sections[section].addItem(item, pos)
        this.refresh()
      }
    }
  }
  refresh() {
    if (this.sections instanceof Array) {
      this.sections.forEach(section => {
        this.element.appendChild(section.element)
      })
    }
  }
  publish(path, value) {
    if (path instanceof VPath) {
      let section = this.sections[path.row]
      if (section instanceof UIPictureToolsSection) {
        if (section.items instanceof Array && section.items[path.pos] instanceof UIPictureToolsItemInput) {
          section.items[path.pos].value = value
        }
      }
    }
  }
  configure(list, locale) {
    console.log(list)
    let bound = this
    if (typeof locale !== "string") locale = "en"

    Object.keys(list).forEach((key, row) => {
      let section = list[key]
      let sectionTools = new UIPictureToolsSection(section.attr, locale)
      bound.addSection(sectionTools)

      if (section.items instanceof Array) {
        section.items.forEach((it, pos) => {
          let item = null
          switch (it.type) {
            case "button":
              item = new UIPictureToolsItemButtom(it.attr, locale)
              break
            case "input":
              item = new UIPictureToolsItemInput(it.attr, locale)
              break
          }
          if (item instanceof UIPictureToolsItem) {
            bound.addItem(row, item)
            item.on('click', e => {
              bound.emit("select", { path: new VPath(row, pos) })
            })
          }
        })
      }
    })
  }
}