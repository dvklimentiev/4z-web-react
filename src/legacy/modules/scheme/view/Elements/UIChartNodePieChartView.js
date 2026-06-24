import UIChartNode from './UIChartNode.js'
import UIPieChartView from 'Lib/views/plot/UIPieChartView.js'

import VFrame from '../../model/VFrame.js'

export default class UIChartNodePieChartView extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 400, 300)

    bundle.type = 'PieChart'
    bundle._parameters = Object.assign(bundle._parameters, {
      label: {
        caption: { ru: 'Заголовок', en: 'Caption' },
        type: 'string',
        value: 'Круговая диаграмма',
        export: false,
      },
      dataSource: {
        caption: { ru: 'Источник данных', en: 'Data Sourse' },
        type: 'array',
        value: [],
        export: true,
      },
    })

    bundle.element = updateElement(bundle.element)

    this.data = []

    function updateElement(el) {
      let plot = new UIPieChartView({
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
          label: options.label
        }
        plot.clear()
      }

      el.setDataSource = function (data) {
        console.log(data)
        plot.dataSource = data
      }

      el.reload = function () {
        plot.reload()
      }

      el.onresize = handleResizeElement //.apply(plot)
      return el
    }
  }

  get dataSource() {
    return this._data
  }
  set dataSource(val) {
    if (val instanceof Array) {
      return (this._data = val)
    } else {
      throw new Error('Wrong value type')
    }
  }

  configure() {
    super.configure()
    let bundle = this
    let label = bundle.getParameter('label')
    
    let dataSource = bundle.getParameter('dataSource')

    if (bundle.element) {
      bundle.element.configure({
        label: label,
      })

      bundle.element.setDataSource(dataSource)
      bundle.element.reload()
    }
  }
}
