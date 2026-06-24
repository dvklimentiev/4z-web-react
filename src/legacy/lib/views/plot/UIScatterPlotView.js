import UIDecartPlotView from './UIDecartPlotView'
import './main.scss'

export default class UIScatterPlotView extends UIDecartPlotView {
  constructor(config = { width: 400, height: 260 }) {
    super(config)
    let bundle = this
    this._data = []

    function updatePlotArea(element) {
      let bundle = this
      let context = element.getContext('2d')

      element.drawPoint = (x, y, color) => {
        const pointSize = 1
        context.fillStyle = color
        context.fillRect(
          bundle.plottingArea.x0 + x,
          bundle.plottingArea.y0 - y,
          pointSize,
          pointSize,
        )
      }
      element.drawPath = (data) => {
        data.forEach((p) => {
          element.drawPoint(Math.abs(p.x), Math.abs(p.y)) // 1.5,
        })
      }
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
            x: config.width / 2,
            y: config.height - config.padding.bottom / 4,
          },
          config.axisX,
        )
        element.axisLegend(
          {
            x: -config.height / 2,
            y: config.padding.left / 4,
            rotate: -90.0,
          },
          config.axisY,
        )
        element.axisPointsLegentX(
          {
            width: config.width,
            height: config.height,
            padding: config.padding,
          },
          config.axisX,
        )
        element.axisPointsLegentY(
          {
            width: config.width,
            height: config.height,
            padding: config.padding,
            max: config.axisY.lim.max,
            min: config.axisY.lim.min,
          },
          config.axisY,
        )
        element.drawGrid({
          width: config.width,
          height: config.height,
          padding: config.padding,
          max: config.axisY.lim.max,
          min: config.axisY.lim.min,
        })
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

    bundle.plotArea = updatePlotArea.apply(bundle, [bundle.plotArea])
    bundle.plotArea.clear()

    bundle.element.appendChild(bundle.plotArea)
  }
  set config(val) {
    super.config = val

    if ('stepX' in val) this._config.stepX = val.stepX
    if ('stepY' in val) this._config.stepY = val.stepY
    if ('basal' in val) this._config.basal = val.basal
    if ('limMax' in val) this._config.limits.max = val.limMax
    if ('limMin' in val) this._config.limits.min = val.limMin
    if ('limMed' in val) this._config.limits.med = val.limMed
  }
  get config() {
    console.log('UIScatterPlotView', 'get config', this._config)
    return this._config
  }
  get dataSource() {
    return this._data
  }
  set dataSource(val) {
    this._data = val
  }
  drawPoint(x, y, label = 0) {
    let bundle = this
    let color = bundle.colors[label % 9]
    bundle.plotArea.drawPoint(x, y, color)
  }
  draw(data) {
    let bundle = this
    bundle.plotArea.drawPath(data)
  }
  clear() {
    let bundle = this
    bundle.plotArea.clear()
  }
  get plottingArea() {
    return {
      x0: this.config.padding.left,
      y0: this.config.height - this.config.padding.bottom,
      width: Math.abs(
        this.config.width -
          (this.config.padding.left + this.config.padding.right),
      ),
      height: Math.abs(
        this.config.height -
          (this.config.padding.top + this.config.padding.bottom),
      ),
    }
  }
  get scaleX() {
    return (
      this.plottingArea.width /
      Math.abs(this.config.axisX.lim.max - this.config.axisX.lim.min)
    )
  }
  get scaleY() {
    return (
      this.plottingArea.height /
      Math.abs(this.config.axisY.lim.max - this.config.axisY.lim.min)
    )
  }
  preload(data) {
    let bundle = this
    //console.log('preload->', data)

    let limX = { min: 0, max: data.length } //{ min: Infinity, max: -Infinity }
    let limY = { min: Infinity, max: -Infinity }

    bundle._data.forEach((p) => {
      limY.min = Math.min(p.y, limY.min)
      limY.max = Math.max(p.y, limY.max)
    })

    bundle.config.axisX.lim = {
      min: Math.floor(limX.min / 10) * 10,
      max: Math.ceil(limX.max / 10) * 10,
    }
    bundle.config.axisY.lim = {
      min: Math.floor(limY.min / 10) * 10,
      max: Math.ceil(limY.max / 10) * 10,
    }

    if (bundle.config.basal == -Infinity)
      bundle.config.basal = bundle.config.axisY.lim.min
    else if (bundle.config.basal == Infinity)
      bundle.config.basal = bundle.config.axisY.lim.max
  }
  reload() {
    let bundle = this
    if (bundle._data.length === 0)
      bundle._data = [
        { x: 0, y: 1 },
        { x: 1, y: 2 },
        { x: 2, y: 3 },
        { x: 3, y: 4 },
        { x: 4, y: 5 },
        { x: 5, y: 6 },
        { x: 6, y: 7 },
        { x: 7, y: 8 },
        { x: 8, y: 9 },
        { x: 9, y: 10 },
        { x: 10, y: 11 },
        { x: 11, y: 12 },
        { x: 12, y: 13 },
        { x: 13, y: 14 },
        { x: 14, y: 15 },
        { x: 15, y: 16 },
        { x: 16, y: 17 },
        { x: 17, y: 18 },
        { x: 18, y: 19 },
        { x: 19, y: 20 },
      ]
    
    if (bundle._data instanceof Array) {
      bundle.preload(bundle.currentDataFrame)
      bundle.clear()
      bundle.drawLimAxes()
      bundle.drawBasal()
      
      let limX = bundle.config.axisX.lim 
      let limY = bundle.config.axisY.lim
    
      bundle._data.forEach((p) => {
        bundle.drawPoint(
          Math.abs(p.x - limX.min) * bundle.scaleX,
          (Math.abs(p.y - limY.min) * bundle.scaleY) / 1.5,
          p.label,
        )
      }) 
    
    } else {
      //console.log('reload', 'never')
    }
  }
}
