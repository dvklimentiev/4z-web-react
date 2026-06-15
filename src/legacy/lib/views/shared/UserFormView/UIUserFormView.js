import UIView from 'UIKit/View'
import './main.scss'

export default class UIUserFormView extends UIView {
  constructor() {
    super()

    let bundle = this
    bundle.element = document.createElement('div')
    bundle.element.classList.add("gwf_form")
    let container = document.createElement('div')
    container.classList.add("gwf_form-container")
    bundle.element.appendChild(container)

    bundle.header = document.createElement('div')
    bundle.header.classList.add("gwf_form-header")

    bundle.body = document.createElement('div')
    bundle.body.classList.add("gwf_form-body")

    bundle.footer = document.createElement('div')
    bundle.footer.classList.add("gwf_form-footer")

    container.appendChild(bundle.header)
    container.appendChild(bundle.body)
    container.appendChild(bundle.footer)
  }
  reload() {
    this.emit("reload", null)
  }
}