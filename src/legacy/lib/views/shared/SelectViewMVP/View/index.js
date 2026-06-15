import UIView from 'UIKit/View'
import './index.scss'

export default class SelectView extends UIView {
  constructor({ checkedValue, items, ...rest }) {
    super()
    this.element = document.createElement('div')

    if (rest.className) {
      this.element.className = rest.className
    }
    this.element.classList.add('select')

    const container = document.createElement('select')
    container.className = 'custom-select'
    const levels = items.map(({ name, value }) => {
      const levelOpt = document.createElement('option')
      levelOpt.textContent = name
      levelOpt.value = value
      return levelOpt
    })

    container.selectedIndex = checkedValue

    container.append(...levels)
    this.element.appendChild(container)
  }

  getElement() {
    return this.element
  }
}
