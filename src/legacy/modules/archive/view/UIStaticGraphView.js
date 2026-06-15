import UIView from 'UIKit/View'
import { windowManager } from '@/core/index'
import Plotly from 'plotly.js-dist-min'
import UIPopupMenu from 'UIKit/PopupMenu'
import Preferences from 'Lib/preferences/index.js'

export default class ArchiveGraph extends UIView {
  constructor() {
    super()
    let bound = this
    bound.element = createElement()
    this.min = Infinity
    this.max = -Infinity
    this.traces = []
    this.zeroTraces = []
    function createElement() {
      let element = document.createElement('div')
      return element
    }
  }

  setData(data, keys) {
    const tracesCount = data[0]?.length ?? 0
    this.min = Infinity
    this.max = -Infinity
    const x = data.map((v) => v[0])
    const zeroTraces =
      tracesCount > 0
        ? new Array(tracesCount - 1).fill(0).map(() => ({
            x,
            y: new Array(data.length),
            showlegend: false,
            type: 'line',
            line: {
              shape: 'linear',
              color: 'red',
            },
          }))
        : []

    const traces =
      tracesCount > 0
        ? new Array(tracesCount - 1).fill(0).map((_, i) => ({
            x,
            y: new Array(data.length),
            name: keys[i],
            type: 'line',
            line: {
              shape: 'linear',
            },
          }))
        : []

    for (let i = 1; i < tracesCount; i++) {
      for (let j = 0; j < data.length; j++) {
        if (data[j][i] === '-') {
          if (data[j - 1]) {
            zeroTraces[i - 1].y[j - 1] = data[j - 1][i]
          }
          while (data[j] && data[j][i] === '-') {
            zeroTraces[i - 1].y[j] = zeroTraces[i - 1].y[j - 1]
            j++
          }
          if (data[j]) zeroTraces[i - 1].y[j] = data[j][i]
          j--
        } else {
          traces[i - 1].y[j] = data[j][i]
          this.min = Math.min(this.min, data[j][i])
          this.max = Math.max(this.max, data[j][i])
        }
      }
    }
    this.traces = traces
    this.zeroTraces = zeroTraces
    this.min = this.min === Infinity ? 0 : this.min
    this.max = this.max === -Infinity ? 0 : this.max
    this.init()
  }

  mount() {
    const resizeObserver = new ResizeObserver((entries) =>
      requestAnimationFrame(() => {
        const { width, height } = entries[0].contentRect
        this.width = width < 500 ? 500 : width
        this.height = height
        this.init()
      })
    )
    if (this.element.parentElement) {
      resizeObserver.observe(this.element.parentElement)
    }
  }

  init() {
    const layout = {
      margin: {
        l: 75,
        r: 50,
        t: 50,
        b: 75,
      },
      width: this.width,
      height: this.height,
      autosize: true,
      xaxis: {
        title: 't',
        type: 'date',
        tickformat: '%M:%S',
      },
      yaxis: {
        title: 'f(t)',
        range: [this.min - 1, this.max + 1],
        fixedrange: true,
      },
      showlegend: true,
    }
    Plotly.newPlot(this.element, this.traces.concat(this.zeroTraces), layout)
    this.element.on('plotly_legendclick', (e) => {
      const isLinear = this.traces[e.expandedIndex].line.shape === 'linear'
      const isVisible = this.traces[e.expandedIndex].visible !== 'legendonly'
      const popupmenu = new UIPopupMenu().create({
        0: {
          index: 0,
          type: 'item',
          name: 'visible',
          caption: isVisible
            ? { ru: 'Скрыть', en: 'Hide' }
            : { ru: 'Отобразить', en: 'Show' },
        },
        1: {
          index: 1,
          type: 'item',
          name: 'stepwise',
          caption: isLinear
            ? { ru: 'Ступенчатый', en: 'Stepwise' }
            : { ru: 'Линейный', en: 'Linear' },
        },
      })
      popupmenu.on('select', (item) => {
        if (item.index === 0) {
          this.traces[e.expandedIndex].visible = isVisible ? 'legendonly' : true
          Plotly.restyle(
            this.element,
            { visible: this.traces[e.expandedIndex].visible },
            [e.expandedIndex, e.expandedIndex + this.traces.length]
          )
        } else if (item.index === 1) {
          const shape = (this.traces[e.expandedIndex].line.shape = isLinear
            ? 'hv'
            : 'linear')
          Plotly.restyle(this.element, { 'line.shape': [shape] }, [
            e.expandedIndex,
            e.expandedIndex + this.traces.length,
          ])
        }
      })
      popupmenu.show(e.event)
      return false
    })
  }
}
