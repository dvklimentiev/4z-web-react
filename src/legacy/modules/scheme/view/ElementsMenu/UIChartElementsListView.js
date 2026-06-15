import UIChartMenuListHolder from './UIChartMenuListHolder.js'
import UIChartMenuListItem from './UIChartMenuListItem.js'
import './menu.scss'

export default class UIChartElementsListView extends UIChartMenuListHolder {
  constructor(settings, locale) {
    super()
    let bound = this
    bound.sections = []

    if (settings instanceof Object) bound.configure(settings, locale)
  }
  addSection(caption) {
    let bound = this
    let section = super.addSection(caption)
    bound.sections.push(section)
    return section
  }
  addItem(item, indexOfSection) {
    let bound = this
    if (!(item instanceof UIChartMenuListItem)) return
    if (typeof indexOfSection == "number" && indexOfSection in bound.sections) {
      let indexOfItem = bound.sections[indexOfSection].append(item)
      item.element.addEventListener("click", e => {
        bound.emit("select", [indexOfSection, indexOfItem])
      })
    }
  }
  configure(settings, locale) {
    let bound = this
    if (typeof locale !== "string") locale = "en"
    Object.keys(settings).forEach((name, indexOfSection) => {
      bound.addSection(name)
      let section = settings[name]
      section.forEach((it, indexOfItem) => {
        bound.addItem(new UIChartMenuListItem(it, locale), indexOfSection)
      })
    })
  }
}