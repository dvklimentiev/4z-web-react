import UIPlotView from './UIPlotView'
import './main.scss'

export default class UIPolarPlotView extends UIPlotView {
  constructor(config = { width: 400, height: 260 }) {
    super(config)
    let bundle = this

    bundle._config = Object.assign({}, bundle._config, {
      stepR: 20,
      stepF: 10,
      hole: 0,
      displayValues: true,
    })
  
    bundle._data = []

    function createPlotArea() {
      let bundle = this
      let element = document.createElement('canvas')
      element.width = bundle.config.width
      element.height = bundle.config.height
      element.style.position = 'absolute'
      let context = element.getContext('2d')

      function getAngle(s) {
        return 2 * Math.PI * s
      }
      function getRadius(s) {
        return s
      }

      element.drawLabel = (position, config = {}) => {
        const x = position.x
        const y = position.y

        context.font = config.font
        context.fillStyle = config.color
        context.textAlign = config.align
        context.fillText(config.title, x, y) // Draw the text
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
        context.font = config.legends.font

        for (let i = 0; i < data.length; i++) {
          let color = data[i].color
          let legend = data[i].legend

          const x = config.width - config.padding.right + 10
          const y = config.padding.top + i * 20

          context.fillStyle = config.legends.color
          context.textAlign = 'start'
          context.fillText(legend, x, y)
          context.fillStyle = color
          context.fillRect(x - 15, y - 10, 10, 10)
        }
      }
      element.drawAxes = (config = {}) => {}
      element.clear = () => {
        let config = this._config
        element.width = config.width
        element.height = config.height

        context.clearRect(0, 0, config.width, config.height)

        element.drawAxes({
          width: config.width,
          height: config.height,
          padding: config.padding,
        })
        element.axisLegend(
          {
            x: -config.height / 2,
            y: config.padding.left / 4,
            rotate: -90.0,
          },
          config.axisY,
        )
        // element.drawGrid({
        //   width: config.width,
        //   height: config.height,
        //   padding: config.padding,
        //   max: config.axisY.lim.max,
        //   min: config.axisY.lim.min,
        // })
        element.drawLabel(
          {
            x: config.width / 2,
            y: config.padding.top / 2,
          },
          config.label,
        )
      }
      return element
    }
    bundle.plotArea = createPlotArea.apply(this)

     if (config instanceof Object) {
      bundle.config = config
    }
  }
  set config(val) {
    super.config = val
    //if ('width' in val) this._config.width = val.width
    //if ('height' in val) this._config.height = val.height
    if ('hole' in val) this._config.hole = val.hole
    if ('displayValues' in val) this._config.displayValues = val.displayValues

    if ('stepF' in val) this._config.stepF = val.stepF
    if ('stepR' in val) this._config.stepR = val.stepR
    //if ('label' in val) this._config.label.title = val.label

    if ('limMax' in val) this._config.limits.max = val.limMax
    if ('limMin' in val) this._config.limits.min = val.limMin
    if ('limMed' in val) this._config.limits.med = val.limMed
  }
  get config() {
    return this._config
  }
  get dataSource() {
    return this._data
  }
  set dataSource(val) {
    this._data = val
  }
  
  draw(data) {
    let bundle = this
    bundle.plotArea.draw(data, {
      hole: bundle.config.hole,
      displayValues: bundle.config.displayValues,
    })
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
  drawLegends(data) {
    let bundle = this
    bundle.plotArea.drawLegends(data, {
      width: bundle.config.width,
      height: bundle.config.height,
      padding: bundle.config.padding,
      legends: bundle.config.legends,
    })
  }
  clear() {
    let bundle = this
    bundle.plotArea.clear()
  }
  get plottingArea() {
    let x0 = this.config.padding.left
    let y0 = this.config.height - this.config.padding.bottom
    let width = Math.abs(
      this.config.width -
        (this.config.padding.left + this.config.padding.right),
    )
    let height = Math.abs(
      this.config.height -
        (this.config.padding.top + this.config.padding.bottom),
    )
    let centerX = x0 + width / 2
    let centerY = y0 - height / 2
    return { x0, y0, width, height, centerX, centerY }
  }
  preload(data) {
    //let bundle = this
  }
  reload() {
    let bundle = this
    if (bundle._data instanceof Array) {
      bundle.preload(bundle.dataSource)
      bundle.clear()
      bundle.draw(bundle.dataSource)
      //bundle.drawGrid()
      bundle.drawLegends(bundle.dataSource)
    } else {
      throw new Error('Wrong value type')
    }
  }
}
