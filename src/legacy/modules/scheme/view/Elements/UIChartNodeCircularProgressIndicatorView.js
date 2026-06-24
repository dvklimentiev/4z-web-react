import UIChartNode from './UIChartNode.js'
import UICircularProgressIndicatorView from 'Lib/views/plot/UICircularProgressIndicatorView.js'

import VFrame from '../../model/VFrame.js'

export default class UIChartNodeCircularProgressIndicatorView extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 400, 300)

    bundle.type = 'CircularProgressIndicator'
    bundle._parameters = Object.assign(bundle._parameters, {
      label: {
        caption: { ru: 'Заголовок', en: 'Caption' },
        type: 'string',
        value: 'Круговой индикатор прогресса',
        export: false,
      },
      hole: {
        caption: { ru: 'Отверстие', en: 'Hole' },
        type: 'string',
        value: '80',
        export: false,
      },
      max: {
        caption: { ru: 'Максимум', en: 'Max' },
        type: 'integer',
        value: 100,
        export: false,
      },
      min: {
        caption: { ru: 'Минимум', en: 'Min' },
        type: 'integer',
        value: 0,
        export: false,
      },
      color: {
        caption: { ru: 'Цвет', en: 'Color' },
        type: 'string',
        value: '#008800',
        export: false,
      },
      displayValues: {
        caption: { ru: 'Отображать значения', en: 'Display Values' },
        type: 'boolean',
        value: true,
        export: false,
      },
      dataSource: {
        caption: { ru: 'Значение', en: 'Value' },
        type: 'integer',
        value: 0,
        export: true,
      },
    })

    bundle.element = updateElement(bundle.element)

    this.data = []

    function updateElement(el) {
      let plot = new UICircularProgressIndicatorView({
        width: bundle.frame.width,
        height: bundle.frame.height,
      })

      el.append(plot.element)
      el.classList.add('element-holder')

      function handleResizeElement(e) {
        let w = 0,
          h = 0
        if (!(e instanceof VFrame)) throw new Error('Wrong value parameter')

        w = e.width
        h = e.height

        el.style.left = e.x + 'px'
        el.style.top = e.y + 'px'
        el.style.width = w + 'px'
        el.style.height = h + 'px'
        plot.config = { height: h, width: w }
        plot.clear()
      }

      el.configure = function (options) {
        plot.config = {
          label: options.label,
          hole: options.hole,
          max: options.max,
          min: options.min,
          displayValues: options.displayValues,
          color: options.color
        }
        plot.clear()
      }

      el.setDataSource = function (v) {
        if (typeof parseInt(v) !== 'number') v = 0 
        plot.dataSource = parseInt(v)
      }

      el.reload = function () {
        plot.reload()
      }

      el.onresize = handleResizeElement //.apply(plot)
      return el
    }
  }

  get dataSource() {
    return this.value
  }
  set dataSource(val) {
    if (typeof val == 'number') {
      return (this.value = val)
    } else {
      throw new Error('Wrong value type')
    }
  }

  configure() {
    super.configure()
    let bundle = this
    let label = bundle.getParameter('label')
    let hole = bundle.getParameter('hole')
    let max = bundle.getParameter('max')
    let min = bundle.getParameter('min')
    let displayValues = bundle.getParameter('displayValues')
    let color = bundle.getParameter('color')

    let value = bundle.getParameter('dataSource')

    if (bundle.element) {
      bundle.element.configure({
        label: label,
        hole: hole,
        max: max,
        min: min,
        displayValues: displayValues,
        color: color
      })

      bundle.element.setDataSource(value)
      bundle.element.reload()
    }
  }
}
