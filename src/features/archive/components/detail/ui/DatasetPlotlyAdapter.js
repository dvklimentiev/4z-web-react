import Plotly from 'plotly.js-dist-min'

function createTraces(chartState, colors) {
  const traces = chartState.series.map((item, index) => ({
    x: chartState.times,
    y: item.values,
    name: item.name,
    type: 'scatter',
    mode: 'lines',
    connectgaps: false,
    line: {
      shape: 'linear',
      color: colors[index % colors.length],
      width: 2,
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

function createLayout({ textColor, gridColor, axisLabels }) {
  return {
    autosize: true,
    dragmode: 'zoom',

    margin: {
      l: 70,
      r: 25,
      t: 20,
      b: 85,
    },

    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',

    font: {
      family: 'Gilroy, Arial, sans-serif',
      color: textColor,
      size: 12,
    },

    xaxis: {
      title: {
        text: axisLabels.time,
        standoff: 14,
      },
      type: 'date',
      tickformat: '%H:%M:%S\n%d.%m.%Y',
      hoverformat: '%d.%m.%Y %H:%M:%S',
      nticks: 6,
      automargin: true,
      showgrid: true,
      gridcolor: gridColor,
      showline: true,
      linecolor: gridColor,
      ticks: 'outside',
      tickcolor: textColor,
      zeroline: false,
      fixedrange: false,
    },

    yaxis: {
      title: {
        text: axisLabels.value,
        standoff: 12,
      },
      autorange: true,
      automargin: true,
      showgrid: true,
      gridcolor: gridColor,
      showline: true,
      linecolor: gridColor,
      ticks: 'outside',
      tickcolor: textColor,
      zeroline: false,
      fixedrange: false,
    },

    showlegend: false,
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

  async render({
    chartState,
    textColor,
    gridColor,
    axisLabels,
    onLegendClick = null,
  }) {
    const styles = getComputedStyle(document.documentElement)

    const colors = Array.from({ length: 6 }, (_, index) =>
      styles.getPropertyValue(`--color-chart-${index + 1}`).trim(),
    )

    const chartGridColor = styles.getPropertyValue('--color-chart-grid').trim()
    this.traceCount = chartState.series.length

    this.settings = chartState.series.map(() => ({
      visible: true,
      shape: 'linear',
    }))

    this.onLegendClick =
      typeof onLegendClick === 'function' ? onLegendClick : null

    await Plotly.react(
      this.element,
      createTraces(chartState, colors),
      createLayout({
        textColor,
        gridColor: chartGridColor || gridColor,
        axisLabels,
      }),
      {
        responsive: true,
        displaylogo: false,
        displayModeBar: false,
        scrollZoom: true,
        doubleClick: 'autosize',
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

  async control(action) {
    if (this.isDestroyed) return

    if (action === false || action === 'zoom' || action === 'pan') {
      await Plotly.relayout(this.element, {
        dragmode: action,
      })

      return
    }

    if (action === 'reset') {
      await Plotly.relayout(this.element, {
        'xaxis.autorange': true,
        'yaxis.autorange': true,
      })
    }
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
