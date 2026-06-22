import UIChartNode from './UIChartNode.js'
import UILineGraphView from 'Lib/views/plot/UILineGraphView.js'
import UIScatterPlotView from 'Lib/views/plot/UIScatterPlotView.js'

import VFrame from '../../model/VFrame.js'

export default class UIChartNodeLineGraphPlotView extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 400, 300)

    bundle.type = 'LineGraph'
    bundle._parameters = Object.assign(bundle._parameters, {
      label: {
        caption: { ru: 'Заголовок', en: 'Caption' },
        type: 'string',
        value: 'Линейный график',
        export: false,
      },
      axisXlegend: {
        caption: { ru: 'Легенда X', en: 'X-Axis Legend' },
        type: 'string',
        value: 'Ось X',
        export: false,
      },
      axisYlegend: {
        caption: { ru: 'Легенда Y', en: 'Y-Axis Legend' },
        type: 'string',
        value: 'Ось Y',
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
      let plot = new UILineGraphView({
        with: bundle.frame.width,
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
          axisXlegend: options.axisXlegend,
          axisYlegend: options.axisYlegend,
        }
        plot.clear()
      }

      el.setDataSource = function(data) {
        console.log(data)
        plot.dataSource = data
      }

      el.reload = function() {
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
    return (this._data = val)
  }

  configure() {
    super.configure()
    let bundle = this
    let label = bundle.getParameter('label')
    let axisXlegend = bundle.getParameter('axisXlegend')
    let axisYlegend = bundle.getParameter('axisYlegend')

    let dataSource = bundle.getParameter('dataSource')
    console.log("--->", dataSource)

    if (bundle.element) {
      bundle.element.configure({
        label: label,
        axisXlegend: axisXlegend,
        axisYlegend: axisYlegend,
      })

      bundle.element.setDataSource(dataSource)
      bundle.element.reload()
    }
  }
}
