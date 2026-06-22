import UIPlotView from './UIPlotView'
import './main.scss'

export default class UIDecartPlotView extends UIPlotView {
  constructor(config = { width: 400, height: 260 }) {
    super(config)
    let bundle = this

    bundle._config = Object.assign({}, bundle._config, {
      step: 20,
      axisX: {
        color: 'black',
        legend: 'Axis X',
        font: '10px Arial',
        lim: { min: 0, max: 100 },
      },
      axisY: {
        color: 'black',
        legend: 'Axis Y',
        font: '10px Arial',
        lim: { min: 0, max: 100 },
      },
    })
    bundle._data = []
    function updatePlotArea(element) {
      let bundle = this
      let step = bundle.config.step
      let context = element.getContext('2d')
      element.getX = (x) => {
        return (
          bundle.plottingArea.x0 +
          Math.abs(x - bundle.config.axisX.lim.min) * bundle.scaleX
        )
      }
      element.getY = (y) => {
        let coordY =
          bundle.plottingArea.y0 +
          (bundle.config.axisY.lim.min - y) * bundle.scaleY
        return coordY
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
        context.strokeStyle = '#0aa'
        context.lineWidth = 0.1

        for (
          var i = config.padding.left;
          i <= config.width - config.padding.right;
          i += step
        ) {
          //Вертикальные
          context.beginPath()
          context.moveTo(i, config.padding.top)
          context.lineTo(i, config.height - config.padding.bottom)
          context.closePath()
          context.stroke()
        }
        for (
          var i = config.padding.bottom;
          i <= config.height - config.padding.top;
          i += step
        ) {
          //Горизонтальные
          context.beginPath()
          context.moveTo(config.padding.left, config.height - i)
          context.lineTo(config.width - config.padding.right, config.height - i)
          context.closePath()
          context.stroke()
        }
      }
      element.axisLegent = (position, config = {}) => {
        const x = position.x
        const y = position.y

        context.font = config.font
        context.fillStyle = config.color
        if ('rotate' in position) {
          context.save()
          context.rotate(Math.PI * (position.rotate / 180)) // or simply Math.PI / 2

          context.textAlign = 'center' // Center alignment to draw exactly at the new origin
          context.textBaseline = 'middle'
          context.fillText(config.legend, x, y) // Draw the text
          context.restore()
        } else {
          context.textAlign = 'center' // Center alignment to draw exactly at the new origin
          context.textBaseline = 'middle'
          context.fillText(config.legend, x, y)
        }
      }
      element.axisPointsLegentY = (position = {}, config = {}) => {
        context.fillStyle = config?.color ?? 'black'
        context.textAlign = config?.align ?? 'center' // Center alignment to draw exactly at the new origin
        context.textBaseline = config?.baseline ?? 'middle'
        context.font = config?.font ?? '10px Arial'
        let min = config?.lim?.min ?? 0,
          max = config?.lim?.max ?? 100

        let intervals =
          (position.height - (position.padding.top + position.padding.bottom)) /
          step

        for (var i = 1; i <= intervals; i++) {
          let posX = (position.padding.left * 3) / 4
          let posY = position.height - (position.padding.bottom + i * step)
          let label = parseInt(min + (i * (max - min)) / intervals)

          context.fillText(label, posX, posY)
        }
      }
      element.axisPointsLegentX = (position = {}, config = {}) => {
        context.fillStyle = config?.color ?? 'black'
        context.textAlign = config?.align ?? 'center' // Center alignment to draw exactly at the new origin
        context.textBaseline = config?.baseline ?? 'middle'
        context.font = config?.font ?? '10px Arial'
        let min = config?.lim?.min ?? 0,
          max = config?.lim?.max ?? 100

        let intervals =
          (position.width - (position.padding.left + position.padding.right)) /
          step

        for (var i = 1; i <= intervals; i++) {
          let posX = position.padding.left + i * step
          let posY = position.height - (position.padding.bottom * 3) / 4
          let label = parseInt(min + (i * (max - min)) / intervals)

          context.fillText(label, posX, posY)
        }
      }
      element.drawAxes = (config = {}) => {
        //Ось X
        context.beginPath()
        context.moveTo(
          config.padding.left,
          config.height - config.padding.bottom,
        )
        context.lineTo(
          config.width - config.padding.right,
          config.height - config.padding.bottom,
        )
        context.strokeStyle = 'black'
        context.lineWidth = 0.5
        context.closePath()
        context.stroke()

        //Ось Y
        context.beginPath()
        context.moveTo(config.padding.left, config.padding.top)
        context.lineTo(
          config.padding.left,
          config.height - config.padding.bottom,
        )
        context.strokeStyle = 'black'
        context.lineWidth = 0.5
        context.closePath()
        context.stroke()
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
        element.axisLegent(
          {
            x: config.width / 2,
            y: config.height - config.padding.bottom / 4,
          },
          config.axisX,
        )
        element.axisLegent(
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
          },
          config.axisY,
        )
        element.drawGrid({
          width: config.width,
          height: config.height,
          padding: config.padding,
        })
        element.drawLabel(
          {
            x: config.width / 2,
            y: config.padding.top / 2,
          },
          config.label,
        )
      }
      element.draw = (data) => {
        //
      }
      return element
    }
    
    bundle.plotArea = updatePlotArea.apply(this, [bundle.plotArea])
    bundle.plotArea.clear()
    
    if (config instanceof Object) {
      bundle.config = config
    }
    
    //bundle.element.appendChild(bundle.plotArea)
  }
  set config(val) {
    super.config = val
    if ('padding' in val) this._config.padding = val.padding
    if ('step' in val) this._config.step = val.step
    if ('axisXlegend' in val) this._config.axisX.legend = val.axisXlegend
    if ('axisYlegend' in val) this._config.axisY.legend = val.axisYlegend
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
    bundle.element.draw(data)
  }
  clear() {
    let bundle = this
    bundle.element.clear()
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
    if (bundle._data instanceof Array) {
      let limX = { min: Infinity, max: -Infinity }
      let limY = { min: Infinity, max: -Infinity }

      let scaleX = 1,
        scaleY = 1

      bundle._data.forEach((p) => {
        limX.min = Math.min(p.x, limX.min)
        limX.max = Math.max(p.x, limX.max)

        limY.min = Math.min(p.y, limY.min)
        limY.max = Math.max(p.y, limY.max)
      })

      bundle.config.axisX.lim = limX
      bundle.config.axisY.lim = limY

      scaleX = bundle.scaleX
      scaleY = bundle.scaleY
      bundle.clear()
    } else {
      throw new Error('reload: dataSource is not an Array')
    }
  }
}
