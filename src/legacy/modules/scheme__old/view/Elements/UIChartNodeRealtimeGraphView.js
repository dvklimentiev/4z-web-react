import UIChartNode from './UIChartNode.js'
import Plotly from 'plotly.js-dist-min'
import './graph.scss'

export default class UIChartNodeRealtimeGraphView extends UIChartNode {
  constructor() {
    super()
    let bound = this
    bound.lastCleaningTime = new Date().getTime()
    bound.type = 'RealtimeChart'
    bound._parameters = Object.assign(bound._parameters, {
      value: { caption: {ru: "Значение", en: "Value"}, type: 'string', value: '0.0', export: true },
    })

    bound.element = updateElement(bound.element)

    this.data = []

    function updateElement(el) {
      const chart = document.createElement('div')
      chart.classList.add('graph')
      let prevFrameParams

      el.appendChild(chart)
      el.configure = function (config) {
        if (!(config instanceof Object)) return
        // @NOTE: Если параметры размеров изменились, то перерисовываем график
        if (
          bound._frame.width !== prevFrameParams?.width ||
          bound._frame.height !== prevFrameParams?.height
        ) {
          bound.initChart(bound._frame)
          prevFrameParams = bound._frame
        }
        bound.onMessage(config.parameterValue)
      }
      return el
    }
  }

  configure() {
    let bound = this
    if (bound.element)
      bound.element.configure({
        parameterValue: bound.getParameter('value'),
      })
  }

  getShapes(time) {
    return [
      {
        type: 'line',
        x0: new Date(time - 6 * 1000 + 10),
        y0: 150,
        x1: new Date(time + 6 * 1000 + 10),
        y1: 150,
        line: {
          color: 'green',
          width: 1,
        },
      },
      {
        type: 'line',
        x0: new Date(time - 6 * 1000 + 10),
        y0: 250,
        x1: new Date(time + 6 * 1000 + 10),
        y1: 250,
        line: {
          color: 'green',
          width: 1,
        },
      },
      {
        type: 'line',
        x0: new Date(time - 6 * 1000 + 10),
        y0: 125,
        x1: new Date(time + 6 * 1000 + 10),
        y1: 125,
        line: {
          color: 'red',
          width: 1,
        },
      },
      {
        type: 'line',
        x0: new Date(time - 6 * 1000 + 10),
        y0: 275,
        x1: new Date(time + 6 * 1000 + 10),
        y1: 275,
        line: {
          color: 'red',
          width: 1,
        },
      },
    ]
  }

  initChart(frame) {
    const trace = {
      x: [0],
      y: [0],
      type: 'line',
      mode: 'lines',
      fill: 'tozeroy',
      line: {
        shape: 'hv',
      },
    }

    const layout = {
      margin: {
        l: 75,
        r: 50,
        t: 50,
        b: 75,
      },
      width: frame.width,
      height: frame.height,
      autosize: true,
      xaxis: {
        title: 'Время',
        type: 'date',
        tickformat: '%M:%S',
      },
      yaxis: {
        title: 'Ось Y',
        range: [0, 300],
      },
      shapes: this.getShapes(this.lastCleaningTime),
      showlegend: false,
    }
    Plotly.newPlot(this.element.lastChild, [trace], layout, {
      staticPlot: true,
    })
  }

  addData(time, value) {
    Plotly.extendTraces(
      this.element.lastChild,
      {
        x: [[new Date(time)]],
        y: [[value]],
      },
      [0]
    )
    this.data.push([time, value])
  }

  onMessage(value) {
    const time = new Date().getTime()

    this.addData(time, Number(value))

    if (time - this.lastCleaningTime > 1000 * 10) {
      this.clear()
      this.lastCleaningTime = time
    }

    this.updateXAxis(time)
  }

  updateXAxis(time) {
    Plotly.relayout(this.element.lastChild, {
      xaxis: {
        title: 'Время',
        type: 'date',
        tickformat: '%M:%S',
        range: [time - 6 * 1000 + 10, time],
      },
      shapes: this.getShapes(time),
    })
  }

  clear() {
    const newData = this.data.slice(-20)
    const config = newData.reduce(
      (acc, [x, y]) => {
        acc.x[0].push(new Date(x))
        acc.y[0].push(y)
        return acc
      },
      { x: [[]], y: [[]] }
    )
    Plotly.restyle(this.element.lastChild, {
      ...config,
    })
    this.data = newData
  }
}
