import UIView from 'UIKit/View'

export default class UIDashboardView extends UIView {
  constructor() {
    super()
    let bundle = this


    let element = document.createElement('div')
    element.classList.add('tab__content-item')
    
    bundle.setData = (data) => {
    }
    bundle.config = (data) => {
    }

    bundle.element = element
  }

  setText(unit) {
    //this.element.setText(unit)
  }
  setDataLines(data) {
    //this.form.setDataLines(data)
  }
}
