import UIPolarPlotView from './UIPolarPlotView'
import UIView from 'UIKit/View'
import './main.scss'

export default class UICircularProgressIndicatorView extends UIPolarPlotView {
  constructor(config = { width: 400, height: 260 }) {
    super(config)
    let bundle = this

    bundle._config = Object.assign({}, bundle._config, {
      hole: 80,
      max: 100,
      min: 0,
      color: '#008800',
      label: {
        title: 'Круговой индикатор прогресса, V',
        font: '12px Arial',
        color: 'black',
        align: 'center',
      },
      legends: [
        {
          color: 'black',
          caption: 'км/ч',
          font: '12px Arial',
          align: 'start',
        },
      ],
      value: {
        color: 'black',
        font: '20px Arial',
        align: 'center',
      },
      limits: {
        min: null,
        max: null,
        med: null,
      },
    })

    bundle.value = null

    function createTooltip(config = {}) {
      let tooltip = document.createElement('canvas')
      tooltip.width = 30
      tooltip.height = 15
      tooltip.style.position = 'absolute'
      tooltip.style.borderWidth = '1px'
      tooltip.style.borderColor = '#000'
      tooltip.style.borderStyle = 'solid'
      tooltip.style.borderRadius = '8px'
      tooltip.style.backgroundColor = '#000'
      tooltip.style.display = 'none'

      var tipctx = tooltip.getContext('2d')
      tipctx.textAlign = 'center'
      tipctx.clearRect(0, 0, tooltip.width, tooltip.height)
      tipctx.fillStyle = '#fff'
      tipctx.textAlign = 'center'

      tipctx.fillText('100', tooltip.width / 2, 10)

      tooltip.show = (e) => {
        tooltip.style.left = `${e.x}px`
        tooltip.style.top = `${e.y}px`
        tooltip.style.display = 'block'
        tipctx.clearRect(0, 0, tooltip.width, tooltip.height)
        tipctx.fillStyle = '#fff'
        tipctx.textAlign = 'center'
        tipctx.fillText(parseInt(e.val), tooltip.width / 2, 10)
      }
      tooltip.hide = () => {
        tooltip.style.display = 'none'
      }
      return tooltip
    }
    function updatePlotArea(element) {
      let bundle = this
      let context = element.getContext('2d')

      function getAngle(s) {
        return 2 * Math.PI * s
      }
      function getRadius(s) {
        return s
      }

      element.drawGrid = (config = {}) => {
        let stepR = bundle.config.stepR
        let stepF = bundle.config.stepF

        const centerX = bundle.plottingArea.centerX
        const centerY = bundle.plottingArea.centerY
        const length =
          Math.min(bundle.plottingArea.width, bundle.plottingArea.height) / 2
        const segments = Math.ceil(360 / stepF)
        const circles = Math.ceil(length / stepR)

        context.strokeStyle = '#0aa'
        context.lineWidth = 0.5

        for (let i = 0; i < segments; i++) {
          // Вычисляем угол для текущего луча
          const angle = (i * 2 * Math.PI) / segments
          // Координаты конца луча
          const endX = centerX + length * Math.cos(angle)
          const endY = centerY + length * Math.sin(angle)

          context.beginPath()
          context.moveTo(centerX, centerY)
          context.lineTo(endX, endY)
          context.stroke()
        }

        for (let i = 0; i < circles; i++) {
          context.beginPath()
          context.arc(centerX, centerY, length - i * stepR, 0, 2 * Math.PI)
          context.stroke()
        }
      }
      element.drawLegends = (data, config = {}) => {
        context.font = '15px Arial'

        for (let i = 0; i < data.length; i++) {
          let color = data[i].color
          let caption = data[i].caption

          const x = bundle.plottingArea.centerX
          const y = bundle.plottingArea.centerY + 25

          context.fillStyle = color
          context.textAlign = 'center'
          context.fillText(caption, x, y)
          //context.fillStyle = color
          //context.fillRect(x - 15, y - 10, 10, 10)
        }
      }
      element.drawAxes = (config = {}) => {
        const a0 = (Math.PI * 3) / 4,
          a1 = (Math.PI * 1) / 4
        const color = config?.color ?? 'grey'
        const hole = config?.hole ?? 70

        const centerX = bundle.plottingArea.centerX
        const centerY = bundle.plottingArea.centerY

        const length =
          Math.min(bundle.plottingArea.width, bundle.plottingArea.height) / 2
        const holeR = (length * hole) / 100
        const x1 = centerX + holeR * Math.cos(a0)
        const y1 = centerY + holeR * Math.sin(a0)

        const x2 = centerX + length * Math.cos(a0)
        const y2 = centerY + length * Math.sin(a0)

        const x3 = centerX + holeR * Math.cos(a1)
        const y3 = centerY + holeR * Math.sin(a1)

        context.strokeStyle = color
        context.fillStyle = color

        context.lineWidth = 0.5
        context.beginPath()
        context.moveTo(x1, y1)
        context.lineTo(x2, y2)
        context.arc(centerX, centerY, length, a0, a1, false)
        context.lineTo(x3, y3)
        context.arc(centerX, centerY, holeR, a1, a0, true)
        context.closePath()
        context.fill()
      }
      element.axisLegend = (config = {}) => {
        const x = bundle.plottingArea.centerX
        const y = bundle.plottingArea.centerY

        const min = bundle.config.min
        const max = bundle.config.max

        const a0 = (Math.PI * 3) / 4,
          a1 = (Math.PI * 1) / 4

        const color = config?.color ?? 'black'
        const font = config?.font ?? '12px Arial'

        const centerX = bundle.plottingArea.centerX
        const centerY = bundle.plottingArea.centerY

        const length =
          Math.min(bundle.plottingArea.width, bundle.plottingArea.height) / 2

        const x0 = centerX + length * Math.cos(a0)
        const y0 = centerY + length * Math.sin(a0) + 15
        const x1 = centerX + length * Math.cos(a1)
        const y1 = centerY + length * Math.sin(a1) + 15

        context.font = font
        context.fillStyle = color
        context.lineWidth = 0.5
        context.textAlign = 'center'

        context.fillText(min, x0, y0)
        context.fillText(max, x1, y1)
      }
      element.drawDashAxie = (angle, h, c, w) => {
        const centerX = bundle.plottingArea.centerX
        const centerY = bundle.plottingArea.centerY
        const length =
          Math.min(bundle.plottingArea.width, bundle.plottingArea.height) / 2

        context.beginPath()
        context.setLineDash([5, 5])
        context.strokeStyle = c
        context.lineWidth = w
        // Координаты конца луча
        const startX = centerX + ((0.7 * h) / 100) * length * Math.cos(angle)
        const startY = centerY + ((0.7 * h) / 100) * length * Math.sin(angle)

        // Координаты конца луча
        const endX = centerX + (h / 100) * length * Math.cos(angle)
        const endY = centerY + (h / 100) * length * Math.sin(angle)

        context.moveTo(startX, startY)
        context.lineTo(endX, endY)
        context.closePath()

        context.stroke()
        context.setLineDash([])
      }
      element.drawLimAxes = (config = {}) => {
        let max = config?.max ?? 100
        let min = config?.min ?? 0
        let hole = config?.hole ?? 70
        let a0 = (Math.PI * 3) / 4
        let aMax = (Math.PI * 6) / 4

        if (config?.limMax) {
          element.drawDashAxie(
            a0 + aMax * ((config.limMax - min) / (max - min)),
            hole,
            'red',
            0.5,
          )
        }
        if (config?.limMin) {
          element.drawDashAxie(
            a0 + aMax * ((config.limMin - min) / (max - min)),
            hole,
            'blue',
            0.5,
          )
        }
        if (config?.limMed) {
          element.drawDashAxie(
            a0 + aMax * ((config.limMed - min) / (max - min)),
            hole,
            'gray',
            0.5,
          )
        }
      }
      element.clear = () => {
        let config = this._config
        element.width = config.width
        element.height = config.height
        context.clearRect(0, 0, config.width, config.height)
        element.drawLabel(
          {
            x: config.width / 2,
            y: config.padding.top / 2,
          },
          config.label,
        )
        element.drawAxes({
          color: '#f0f0f0',
          hole: config.hole,
        })

        element.axisLegend({
          color: 'black',
          font: '16px Arial',
        })
      }
      element.drawSegment = (a0, a1, color, hole = 0) => {
        const centerX = bundle.plottingArea.centerX
        const centerY = bundle.plottingArea.centerY

        const length =
          Math.min(bundle.plottingArea.width, bundle.plottingArea.height) / 2
        const holeR = (length * hole) / 100
        const x1 = centerX + holeR * Math.cos(a0)
        const y1 = centerY + holeR * Math.sin(a0)

        const x2 = centerX + length * Math.cos(a0)
        const y2 = centerY + length * Math.sin(a0)

        const x3 = centerX + holeR * Math.cos(a1)
        const y3 = centerY + holeR * Math.sin(a1)

        context.strokeStyle = color
        context.fillStyle = color
        context.lineWidth = 0.5
        context.beginPath()
        context.moveTo(x1, y1)
        context.lineTo(x2, y2)
        context.arc(centerX, centerY, length, a0, a1, false)
        context.lineTo(x3, y3)
        context.arc(centerX, centerY, holeR, a1, a0, true)
        context.closePath()
        context.stroke()
        context.fill()
      }
      element.drawValue = (v, config = {}) => {
        const centerX = bundle.plottingArea.centerX
        const centerY = bundle.plottingArea.centerY
        const x = centerX
        const y = centerY + 7

        context.strokeStyle = '#fff'
        context.fillStyle = '#000'
        context.lineWidth = 0.5
        context.textAlign = 'center'
        context.font = '26px Arial'

        // 1. Измеряем ширину текста, чтобы фон подошел по размеру
        const textWidth = context.measureText(v).width
        // 2. Рисуем фоновый прямоугольник
        context.fillStyle = 'black'
        context.fillText(v, x, y)
      }
      element.draw = (value, config = {}) => {
        let a0 = (Math.PI * 3) / 4,
          a1 = 0
        let aMax = (Math.PI * 6) / 4

        let hole = config?.hole ?? 70
        let displayValues = config?.displayValues ?? true
        let color = config?.color ?? bundle.colors[1]

        let max = config?.max ?? 100
        let min = config?.min ?? 0

        let val = Math.max(min, Math.min(max, value))
        a1 = a0 + aMax * ((val - min) / (max - min))

        element.drawSegment(a0, a1, color, hole)

        if (displayValues) element.drawValue(val)
      }
      return element
    }

    //bundle.element = createElement.apply(this)
    bundle.plotArea = updatePlotArea.apply(this, [bundle.plotArea])
    bundle.tooltip = createTooltip.apply(this)

    bundle.element.appendChild(bundle.plotArea)
    bundle.element.appendChild(bundle.tooltip)
    bundle.plotArea.clear()

    bundle.on('over', (e) => {
      bundle.tooltip.show(e)
    })
    bundle.on('leave', () => {
      bundle.tooltip.hide()
    })

    if (config instanceof Object) {
      bundle.config = config
    }
  }
  drawLimAxes() {
    let bundle = this
    let config = bundle._config

    bundle.plotArea.drawLimAxes({
      limMax: config.limits.max,
      limMin: config.limits.min,
      limMed: config.limits.med,
      min: config.min,
      max: config.max,
      hole: config.hole,
    })
  }
  set config(val) {
    super.config = val
    if ('max' in val) this._config.max = val.max
    if ('min' in val) this._config.min = val.min
    if ('color' in val) this._config.color = val.color
  }
  get config() {
    return this._config
  }
  get dataSource() {
    return this.value
  }
  set dataSource(val) {
    this.value = val
  }
  draw(value) {
    let bundle = this
    bundle.plotArea.draw(value, {
      hole: bundle.config.hole,
      displayValues: bundle.config.displayValues,
      max: bundle.config.max,
      min: bundle.config.min,
      color:  bundle.config.color,
    })
    bundle.drawLimAxes()
  }
  drawGrid() {
    let bundle = this
    bundle.plotArea.drawGrid({
      width: bundle.config.width,
      height: bundle.config.height,
      padding: bundle.config.padding,
      max: bundle.config.axisY.lim.max,
      min: bundle.config.axisY.lim.min,
    })
  }
  drawLegends() {
    let bundle = this
    let data = bundle.config?.legends ?? []
    bundle.plotArea.drawLegends(data)
  }
  clear() {
    let bundle = this
    bundle.plotArea.clear()
  }
  preload(value) {
    console.log('preload->', value)
  }
  reload() {
    let bundle = this
    bundle.preload(bundle.value)
    bundle.clear()
    bundle.drawLimAxes()
    bundle.draw(bundle.value)
    bundle.drawLegends()
  }
}
