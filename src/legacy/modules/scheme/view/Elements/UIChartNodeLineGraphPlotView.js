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
      stepX: {
        caption: { ru: 'Шаг оси X', en: 'X-Axis Step' },
        type: 'integer',
        value: '50',
        export: false,
      },
      stepY: {
        caption: { ru: 'Шаг оси Y', en: 'Y-Axis Step' },
        type: 'integer',
        value: '20',
        export: false,
      },
      limMax: {
        caption: { ru: 'Верхний предел', en: 'Max Limit' },
        type: 'integer',
        value: '10',
        export: false,
      },
      limMin: {
        caption: { ru: 'Нижний предел', en: 'Min Limit' },
        type: 'integer',
        value: '5',
        export: false,
      },
      basal: {
        caption: { ru: 'Базальная линия', en: 'Basal line' },
        type: 'integer',
        value: '-Infinity',
        export: false,
      },
      //limMed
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
          stepX: options.stepX,
          stepY: options.stepY,
          limMin: options.limMin,
          limMax: options.limMax,
          basal: options.basal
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
    let axisXlegend = bundle.getParameter('axisXlegend')
    let axisYlegend = bundle.getParameter('axisYlegend')
    let stepX = bundle.getParameter('stepX')
    let stepY = bundle.getParameter('stepY')
    let limMin = bundle.getParameter('limMin')
    let limMax = bundle.getParameter('limMax')
    let basal = bundle.getParameter('basal')

    let dataSource = bundle.getParameter('dataSource')

    if (bundle.element) {
      bundle.element.configure({
        label: label,
        axisXlegend: axisXlegend,
        axisYlegend: axisYlegend,
        stepX: stepX,
        stepY: stepY,
        limMin: limMin,
        limMax: limMax,
        basal: basal
      })

      bundle.element.setDataSource(dataSource)
      bundle.element.reload()
    }
  }
}
