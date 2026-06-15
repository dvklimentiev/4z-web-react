// import UIChartNode from './UIChartNode.js'

export default class UIChartNodeRealtimeGraphView extends UIChartNode {
  constructor() {
    super()
    let bound = this
    bound.lastCleaningTime = new Date().getTime()
    bound.type = 'RealtimeChart'
    bound._parameters = Object.assign(bound._parameters, {
      "value": {caption: "Value", type: "string", value: "0.0", export: true}
    })
    
    bound.element = updateElement(bound.element)

    this.data = []
    this.inited = false

    function updateElement(el) {
      const chart = document.createElement('div')
      chart.id = 'chart'
      chart.style.width = '100px'
      chart.style.height = '100px'
      // chart.style.width = '100%'
      // chart.style.height = '100%'
      // chart.style.border = '2px solid #0985FF'
      chart.style.borderRadius = '10px'

      el.appendChild(chart)
      el.configure = function (config) {
        if (!(config instanceof Object)) return
        bound.onMessage(config.parameterValue)
      }

      return el
    }
  }

  configure(){
    let bound = this
    if (bound.element) bound.element.configure({
      parameterValue: bound.getParameter("value"),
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

  initChart() {
    const trace = {
      x: [],
      y: [],
      type: 'line',
      mode: 'lines',
      fill: 'tozeroy',
      line: {
        shape: 'hv',
      },
    }

    const layout = {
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
      showlegend: false
    }

    Plotly.newPlot('chart', [trace], layout, {staticPlot: true})
  }

  addData(time, value) {
    Plotly.extendTraces(
      'chart',
      {
        x: [[time]],
        y: [[value]],
      },
      [0]
    )
    this.data.push([time, value])
  }

  onMessage(value) {
    if (!this.inited) {
      try {
        this.initChart()
        this.inited = true
      } catch (e) {
        return
      }
    }
    const time = new Date().getTime()

    this.addData(time, value)

    if (time - this.lastCleaningTime > 1000 * 10) {
      this.clear()
      this.lastCleaningTime = time
    }

    this.updateXAxis(time)
  }

  updateXAxis(time) {
    Plotly.relayout('chart', {
      xaxis: {
        title: 'Время',
        type: 'date',
        tickformat: '%M:%S',
        range: [time - 6 * 1000 + 10, time],
      },
      shapes: this.getShapes(time)
    })
  }

  clear() {
    const newData = this.data.slice(-60)
    Plotly.restyle('chart', {
      x: [newData.map(([x]) => x)],
      y: [newData.map(([_, y]) => y)],
    })
    this.data = newData
  }
}