import UIView from 'UIKit/View'

export default class UIArchiveTable extends UIView {
  constructor(options) {
    super()
    this.element = Element()
    function Element() {
      let element = document.createElement('div')
      element.classList.add('gwf_ac-table--section')


      let body = document.createElement('div')
      body.classList.add('gwf_ac-table--section-body')

      element.appendChild(body)

      element.addSubView = (v) => {
        if (v instanceof UIView) {
          body.appendChild(v.element)
        } else if (v instanceof HTMLElement) {
          body.appendChild(v)
        }
      }
      return element
    }
    this.configure(options)
  }
  configure(options) {
    // if (options instanceof Object && typeof options.caption == 'string')
    //   this.element.setCaption(options.caption)
    // else this.element.setCaption(null)
  }
  addSubView(v) {
    this.element.addSubView(v)
  }
}
