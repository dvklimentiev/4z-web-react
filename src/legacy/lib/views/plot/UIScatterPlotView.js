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
      return element
    }

    bundle.plotArea = updatePlotArea.apply(bundle, [bundle.plotArea])
    bundle.plotArea.clear()

    bundle.element.appendChild(bundle.plotArea)
  }
  set config(val) {
    super.config = val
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
  reload() {
    let bundle = this
    try {
      super.reload.apply(bundle)
    } catch (error) {
      console.error(error)
      return
    }
    

    // let limX = { min: Infinity, max: -Infinity }
    // let limY = { min: Infinity, max: -Infinity }

    // let scaleX = 1,
    //   scaleY = 1

    // bundle._data.forEach((p) => {
    //   limX.min = Math.min(p.x, limX.min)
    //   limX.max = Math.max(p.x, limX.max)

    //   limY.min = Math.min(p.y, limY.min)
    //   limY.max = Math.max(p.y, limY.max)
    // })

    // bundle.config.axisY.lim = limY
    // bundle.clear()

    let limX = bundle.config.axisX.lim
    let limY = bundle.config.axisY.lim

    let scaleX = bundle.scaleX
    let scaleY = bundle.scaleY
    
    bundle._data.forEach((p) => {
      bundle.drawPoint(
        Math.abs(p.x - limX.min) * scaleX,
        (Math.abs(p.y - limY.min) * scaleY) / 1.5,
        p.label,
      )
    })
  }
}
