import UIView from 'UIKit/View'
import './main.scss'

export default class UIPlotView extends UIView {
  constructor(config = { width: 400, height: 260 }) {
    super()
    let bundle = this
    bundle.colors = [
      '#000000',
      '#990000',
      '#CCCC00',
      '#009900',
      '#990099',
      '#000099',
      '#990099',
      '#009999',
      '#666666',
      '#008080',
    ]
    
    bundle._config = {
      width: 400,
      height: 200,
      step: 20,
      padding: {
        top: 50,
        left: 80,
        right: 80,
        bottom: 50,
      },
      label: {
        title: 'График, f(x)',
        font: '12px Arial',
        color: 'black',
        align: 'center',
      }
    }
    function createElement() {
      let bundle = this
      let element = document.createElement('div')
      element.style.position = 'relative'
      element.width = bundle.config.width
      element.height = bundle.config.height
      return element
    }
    function createPlotArea() {
      let bundle = this
      let element = document.createElement('canvas')
      element.width = bundle.config.width
      element.height = bundle.config.height
      element.style.position = 'absolute'
      return element
    }
    
    bundle.element = createElement.apply(this)
    bundle.plotArea = createPlotArea.apply(this)

    bundle.plotArea.clear()

    if (config instanceof Object) {
      bundle.config = config
    }
  }
  parseX(val) {
    //Применяем регулярные выражения
    if (typeof val == 'number') return val.toString()
    else if (typeof val == 'string') {
      //Мы ожидаем либо число, либо дату
      const isIntReg = /^[-+]?\d+$/
      const isFloatReg = /^-?\d+(\.\d+)?$/
      const isDateRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/
  
      if (isIntReg.test(val) || isFloatReg.test(val)) return val
      else if (isDateRegex.test(x)) {
        let timestamp = Date.parse(bundle.currentDataFrame[i]?.x)
        if (!isNaN(timestamp) && timestamp > 0) {
          let date = new Date(timestamp)
          return new Intl.DateTimeFormat('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(date)
        } else return 0
      }
    }
  }
  set config(val) {
    if ('width' in val) this._config.width = val.width
    if ('height' in val) this._config.height = val.height
    if ('label' in val) this._config.label.title = val.label
  }
  get config() {
    return this._config
  }
  draw() {
  }
  clear() {
    let bundle = this
    bundle.plotArea.clear()
  }
  get plottingArea() {
    let bundle = this
    return {
      x0: bundle.config.padding.left,
      y0: bundle.config.height - bundle.config.padding.bottom,
      width: Math.abs(
        bundle.config.width -
          (bundle.config.padding.left + bundle.config.padding.right),
      ),
      height: Math.abs(
        bundle.config.height -
          (bundle.config.padding.top + bundle.config.padding.bottom),
      ),
    }
  }
  reload() {
    let bundle = this
  }
}