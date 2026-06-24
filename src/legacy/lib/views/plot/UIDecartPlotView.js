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
      limits: {
        min: null,
        max: null,
        med: null,
      },
    })
    bundle._data = []
    function updatePlotArea(element) {
      let bundle = this
      let step = bundle.config.step
      let context = element.getContext('2d')
      function getX(x) {
        return (
          bundle.plottingArea.x0 +
          Math.abs(x - bundle.config.axisX.lim.min) * bundle.scaleX
        )
      }
      function getY(y) {
        let coordY =
          bundle.plottingArea.y0 +
          (bundle.config.axisY.lim.min - y) * bundle.scaleY
        return coordY
      }
      element.drawAxes = (config = {}) => {
        //Ось X
        element.drawAxie(
          config.padding.left - 1,
          config.height - config.padding.bottom,
          config.width - config.padding.right,
          config.height - config.padding.bottom,
          '#000000',
          1.0,
        )
        //Ось Y
        element.drawAxie(
          config.padding.left,
          config.padding.top,
          config.padding.left,
          config.height - config.padding.bottom + 1,
          '#000000',
          1.0,
        )
      }
      element.drawDashAxie = (x0, y0, x1, y1, c, w) => {
        context.beginPath()
        context.setLineDash([10, 5])
        context.strokeStyle = c
        context.lineWidth = w
        context.moveTo(x0, y0)
        context.lineTo(x1, y1)
        context.stroke()
        context.closePath()
        context.setLineDash([])
      }
      element.drawAxie = (x0, y0, x1, y1, c, w) => {
        context.beginPath()
        context.strokeStyle = c
        context.lineWidth = w
        context.moveTo(x0, y0)
        context.lineTo(x1, y1)
        context.stroke()
        context.closePath()
      }
      element.drawLimAxes = (config = {}) => {
        if (config?.max) {
          //--== MAX ==--
          let cMaxY = getY(config.max)
          element.drawDashAxie(
            config.padding.left,
            cMaxY,
            config.width - config.padding.right,
            cMaxY,
            'red',
            0.5,
          )
        }
        if (config?.min) {
          //--== MIN ==--
          let cMinY = getY(config.min)
          element.drawDashAxie(
            config.padding.left,
            cMinY,
            config.width - config.padding.right,
            cMinY,
            'blue',
            0.5,
          )
        }
        if (config?.med) {
          //--==| MEDIANE |==--
          let cMedY = getY(config.med)
          element.drawDashAxie(
            config.padding.left,
            cMedY,
            config.width - config.padding.right,
            cMedY,
            'gray',
            0.5,
          )
        }
      }
      element.drawBasal = (config = {}) => {
        if (config?.basal) {
          let basalY = getY(config.basal)
          element.drawAxie(
            config.padding.left,
            basalY - 1.5,
            config.width - config.padding.right,
            basalY - 1.5,
            'grey',
            1.0,
          )
        }
      }
      element.drawLabel = (position, config = {}) => {
        const x = position.x
        const y = position.y

        context.font = config.font
        context.fillStyle = config.color
        context.textAlign = config.align
        context.fillText(config.title, x, y) // Draw the text
      }
      element.axisPointsLegentY = (position = {}, config = {}) => {
        let stepY = bundle.config.stepY
        context.fillStyle = config?.color ?? 'black'
        context.textAlign = config?.align ?? 'center' // Center alignment to draw exactly at the new origin
        context.textBaseline = config?.baseline ?? 'middle'
        context.font = config?.font ?? '10px Arial'

        let n = Math.ceil(
          (position.height - position.padding.top - position.padding.bottom) /
            stepY,
        )
        let min = position?.min ?? 0,
          max = position?.max ?? 100

        let valStep = Math.ceil((max - min) / n)

        for (var i = 0; i <= n; i++) {
          let posX = (position.padding.left * 3) / 4
          let val = min + i * valStep
          let posY = getY(val)
          if (posY > position.padding.top) {
            context.fillText(val, posX, posY)
          }
        }
      }

      element.axisPointsLegentX = (position = {}, config = {}) => {
        let stepX = bundle.config.stepX
        context.fillStyle = config?.color ?? 'black'
        context.textAlign = config?.align ?? 'center' //Center alignment to draw exactly at the new origin
        context.textBaseline = config?.baseline ?? 'middle'
        context.font = config?.font ?? '10px Arial'

        // let min = config?.lim?.min ?? 0,
        // max = config?.lim?.max ?? 100

        let intervals =
          (position.width - (position.padding.left + position.padding.right)) /
          stepX

        for (var i = 1; i < bundle.currentDataFrame.length; i++) {
          if (i % 10 == 0) {
            //Тут мы будем проводить страшную проверку координаты X
            //Что это? Строка, число или дата?
            let x = bundle.currentDataFrame[i]?.x
            let valX = bundle.parseX(x)
            let posX = getX(i) //position.padding.left + i * stepX
            let posY = position.height - (position.padding.bottom * 3) / 4
            context.fillText(valX, posX, posY)
          }
        }
      }
      element.axisLegend = (position, config = {}) => {
        const x = position.x
        const y = position.y

        context.font = config.font
        context.fillStyle = config.color
        if ('rotate' in position) {
          context.save()
          context.rotate(Math.PI * (position.rotate / 180)) // or simply Math.PI / 2

          context.textAlign = 'center' //Center alignment to draw exactly at the new origin
          context.textBaseline = 'middle'
          context.fillText(config.legend, x, y) //Draw the text
          context.restore()
        } else {
          context.textAlign = 'center' //Center alignment to draw exactly at the new origin
          context.textBaseline = 'middle'
          context.fillText(config.legend, x, y)
        }
      }
      element.drawGrid = (config = {}) => {
        let stepX = bundle.config.stepX
        let stepY = bundle.config.stepY
        context.strokeStyle = '#0aa'
        context.lineWidth = 0.1

        let nX = Math.ceil(
          (config.width - (config.padding.left + config.padding.right)) / stepX,
        )
       
        for (
          //Вертикальные
          var i = 1;
          i < nX;
          i++
        ) {
          let min = config.padding.left
          let posX = min + i * stepX
          
          element.drawAxie(
            posX,
            config.padding.top,
            posX,
            config.height - config.padding.bottom,
            '#0aa',
            0.1,
          )
        }

        let nY = Math.ceil(
          (config.height - config.padding.top - config.padding.bottom) / stepY,
        )

        let min = config?.min ?? 0,
          max = config?.max ?? 100
        let valStep = Math.ceil((max - min) / nY)

        for (
          //Горизонтальные
          var i = 0;
          i <= nY; //config.height - config.padding.top;
          i++
        ) {
          let posY = getY(min + i * valStep)
          if (posY > config.padding.top) {
            element.drawAxie(
              config.padding.left,
              posY,
              config.width - config.padding.right,
              posY,
              '#0aa',
              0.1,
            )
          }
        }
      }
      
      element.draw = (data) => {
        //
      }
      element.clear = (data) => {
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
    
    if ('stepX' in val) this._config.stepX = val.stepX
    if ('stepY' in val) this._config.stepY = val.stepY
    if ('basal' in val) this._config.basal = val.basal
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
  drawLimAxes() {
    let bundle = this
    let config = bundle._config

    bundle.plotArea.drawLimAxes({
      max: config.limits.max,
      min: config.limits.min,
      med: config.limits.med,
      width: config.width,
      height: config.height,
      padding: config.padding,
    })
  }
  drawBasal() {
    let bundle = this
    let config = bundle._config
    let basal = parseFloat(config.basal)
    if (typeof basal == 'number' && basal !== -Infinity && basal !== Infinity)
      bundle.plotArea.drawBasal({
        basal: config.basal,
        width: config.width,
        height: config.height,
        padding: config.padding,
      })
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
  get currentDataFrame() {
    let bundle = this
    // let ixStart =
    //   bundle._data.length - bundle.shift - bundle.offset >= 0
    //     ? bundle._data.length - bundle.shift - bundle.offset
    //     : 0
    // let ixFinish =
    //   ixStart + bundle.shift >= bundle._data.length
    //     ? bundle._data.length
    //     : ixStart + bundle.shift

    return bundle._data //.slice(ixStart, ixFinish)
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
