import Plotly from 'plotly.js-dist-min'

function createTraces(chartState) {
  const traces = chartState.series.map((item) => ({
    x: chartState.times,
    y: item.values,
    name: item.name,
    type: 'scatter',
    mode: 'lines',
    connectgaps: false,
    line: {
      shape: 'linear',
    },
  }))

  const gapTraces = chartState.series.map((item) => ({
    x: chartState.times,
    y: item.gapValues,
    type: 'scatter',
    mode: 'lines',
    showlegend: false,
    hoverinfo: 'skip',
    line: {
      shape: 'linear',
      color: 'red',
    },
  }))

  return [...traces, ...gapTraces]
}

function createLayout({ chartState, textColor, gridColor }) {
  return {
    autosize: true,

    margin: {
      l: 75,
      r: 50,
      t: 50,
      b: 75,
    },

    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',

    font: {
      color: textColor,
    },

    xaxis: {
      title: 't',
      type: 'date',
      tickformat: '%M:%S',
      showgrid: true,
      gridcolor: gridColor,
      showline: true,
      linecolor: gridColor,
      ticks: 'outside',
      tickcolor: gridColor,
      zeroline: false,
    },

    yaxis: {
      title: 'f(t)',
      range: [chartState.minimum - 1, chartState.maximum + 1],
      fixedrange: true,
      showgrid: true,
      gridcolor: gridColor,
      showline: true,
      linecolor: gridColor,
      ticks: 'outside',
      tickcolor: gridColor,
      zeroline: true,
      zerolinecolor: gridColor,
    },

    showlegend: true,

    legend: {
      orientation: 'h',
    },
  }
}

export default class DatasetPlotlyAdapter {
  constructor(element) {
    if (!element) {
      throw new Error('Dataset chart element is required.')
    }

    this.element = element
    this.settings = []
    this.traceCount = 0
    this.isDestroyed = false
    this.onLegendClick = null

    this.handleLegendClick = this.handleLegendClick.bind(this)
  }

  async render({ chartState, textColor, gridColor, onLegendClick = null }) {
    this.traceCount = chartState.series.length

    this.settings = chartState.series.map(() => ({
      visible: true,
      shape: 'linear',
    }))

    this.onLegendClick =
      typeof onLegendClick === 'function' ? onLegendClick : null

    await Plotly.react(
      this.element,
      createTraces(chartState),
      createLayout({
        chartState,
        textColor,
        gridColor,
      }),
      {
        responsive: true,
        displaylogo: false,
      },
    )

    if (this.isDestroyed) {
      return
    }

    this.element.on('plotly_legendclick', this.handleLegendClick)
  }

  handleLegendClick(event) {
    const index = event.curveNumber
    const settings = this.settings[index]

    if (!settings || index >= this.traceCount) {
      return false
    }

    this.onLegendClick?.({
      index,
      x: event.event?.clientX ?? 0,
      y: event.event?.clientY ?? 0,
      isVisible: settings.visible,
      isLinear: settings.shape === 'linear',
    })

    return false
  }

  handleAction(action, index) {
    const settings = this.settings[index]

    if (!settings) {
      return false
    }

    const traceIndexes = [index, index + this.traceCount]

    if (action === 'visibility') {
      settings.visible = !settings.visible

      Plotly.restyle(
        this.element,
        {
          visible: settings.visible ? true : 'legendonly',
        },
        traceIndexes,
      )

      return true
    }

    if (action === 'shape') {
      settings.shape = settings.shape === 'linear' ? 'hv' : 'linear'

      Plotly.restyle(
        this.element,
        {
          'line.shape': settings.shape,
        },
        traceIndexes,
      )

      return true
    }

    return false
  }

  destroy() {
    this.isDestroyed = true

    this.element.removeListener?.('plotly_legendclick', this.handleLegendClick)

    Plotly.purge(this.element)

    this.settings = []
    this.traceCount = 0
    this.onLegendClick = null
  }
}
