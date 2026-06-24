import UIDecartPlotView from './UIDecartPlotView'
import UIView from 'UIKit/View'
import './main.scss'

export default class UILineGraphView extends UIDecartPlotView {
  constructor(config = { width: 400, height: 260 }) {
    super(config)
    let bundle = this

    bundle._config = Object.assign({}, bundle._config, {
      stepX: 20,
      stepY: 20,
    })
    bundle._data = []
    bundle.offset = -10
    bundle.shift = 50

    bundle._data = []

    bundle.offset = -10
    bundle.shift = 50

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
      element.draw = (data) => {
        let cX = 0 //data[0].x
        let cY = data[0]?.y ?? 0

        let limMax = bundle.config.limits.max
        let limMin = bundle.config.limits.min

        for (let i = 1; i < data.length; i++) {
          let y = data[i].y,
            x = i //data[i].x

          if (cY >= limMax) {
            //было превышение сверху
            if (y >= limMax) {
              //осталось превышением сверху
              context.beginPath()
              let color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(cY))
              context.lineTo(getX(cX), getY(y))
              context.lineTo(getX(x), getY(y))
              context.stroke()
              cX = x
              cY = y
            } else if (y < limMax && y > limMin) {
              // а стало нормой
              context.beginPath()
              let color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(cY))
              context.lineTo(getX(cX), getY(limMax))
              context.stroke()

              context.beginPath()
              context.moveTo(getX(cX), getY(limMax))
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.lineTo(getX(cX), getY(y))
              context.lineTo(getX(x), getY(y))
              context.stroke()

              cX = x
              cY = y
            } else if (y <= limMin) {
              //стало превышением снизу
              context.beginPath()
              let color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(cY))
              context.lineTo(getX(cX), getY(limMax))
              context.stroke()

              context.beginPath()
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(getX(cX), getY(limMax))
              context.lineTo(getX(cX), getY(limMin))
              context.stroke()

              context.beginPath()
              color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(limMin))
              context.lineTo(getX(cX), getY(y))
              context.stroke()

              context.beginPath()
              color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(getX(cX), getY(y))
              context.lineTo(getX(x), getY(y))
              context.stroke()

              cX = x
              cY = y
            }
          } else if (cY <= limMin) {
            //было превышение снизу
            if (y >= limMax) {
              //стало превышением сверху
              context.beginPath()
              let color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(cY))
              context.lineTo(getX(cX), getY(limMin))
              context.stroke()

              context.beginPath()
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(getX(cX), getY(limMin))
              context.lineTo(getX(cX), getY(limMax))
              context.stroke()

              context.beginPath()
              color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(limMax))
              context.lineTo(getX(cX), getY(y))
              context.stroke()

              context.beginPath()
              color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(y))
              context.lineTo(getX(x), getY(y))
              context.stroke()

              cX = x
              cY = y
            } else if (y < limMax && y > limMin) {
              //стало в пределах нормы
              context.beginPath()
              let color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(cY))
              context.lineTo(getX(cX), getY(limMin))
              context.stroke()

              context.beginPath()
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(getX(cX), getY(limMin))
              context.lineTo(getX(cX), getY(y))
              context.stroke()

              context.beginPath()
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(getX(cX), getY(y))
              context.lineTo(getX(x), getY(y))
              context.stroke()

              cX = x
              cY = y
            } else if (y <= limMin) {
              //стало превышением снизу
              context.beginPath()
              let color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(cY))
              context.lineTo(getX(cX), getY(y))
              context.stroke()

              context.beginPath()
              color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(y))
              context.lineTo(getX(x), getY(y))
              context.stroke()
              cX = x
              cY = y
            }
          } else {
            //в пределах нормы
            if (y >= limMax) {
              //Стало превышением сверху
              //console.log('стало превышением сверху', cY, y, limMax, limMin)
              context.beginPath()
              context.lineWidth = 0.5
              let color = 'grey'
              context.strokeStyle = color
              context.moveTo(getX(cX), getY(cY))
              context.lineTo(getX(cX), getY(limMax))
              context.stroke()

              context.beginPath()
              color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(limMax))
              context.lineTo(getX(cX), getY(y))
              context.lineTo(getX(x), getY(y))
              context.stroke()

              cX = x
              cY = y
            } else if (y <= limMin) {
              //Стало превышением снизу
              console.log('стало превышением снизу', cY, y, limMax, limMin)

              context.beginPath()
              let color = 'grey'
              context.lineWidth = 0.5
              context.strokeStyle = color
              context.moveTo(getX(cX), getY(cY))
              context.lineTo(getX(cX), getY(limMin))
              context.stroke()

              context.beginPath()
              color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(getX(cX), getY(limMin))
              context.lineTo(getX(cX), getY(y))
              context.lineTo(getX(x), getY(y))
              context.stroke()

              cX = x
              cY = y
            } else {
              //осталось в норме
              //console.log('осталось в норме', cY, y, limMax, limMin)
              let color = 'grey'
              context.beginPath()
              context.moveTo(getX(cX), getY(cY))
              context.lineTo(getX(cX), getY(y))
              context.lineTo(getX(x), getY(y))
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.stroke()
              cX = x
              cY = y
            }
          }
        }
      }
      // Обработчик движения мыши
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect()
        // Вычисляем точные координаты курсора X и Y внутри холста
        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top
        let radius = 5

        let hoveredPoint = { p: null, ix: null }

        // Проверяем, попал ли курсор в какую-либо точку
        bundle.currentDataFrame.forEach((p, ix) => {
          // Вычисляем расстояние между курсором и центром точки
          const dist = Math.sqrt(
            (mouseX - getX(ix)) ** 2 + (mouseY - getY(p.y)) ** 2,
          )
          if (dist < radius) {
            hoveredPoint = { p: p, ix: ix }
          }
        })

        if (hoveredPoint?.ix !== null) {
          // Меняем курсор мыши на "указатель"
          element.style.cursor = 'pointer'
          bundle.emit('over', {
            x: getX(hoveredPoint.ix),
            y: getY(hoveredPoint.p.y),
            val: hoveredPoint.p.y,
          })
        } else {
          element.style.cursor = 'default'
          bundle.emit('leave', null)
          //tooltip.style.display = 'none' // Прячем подсказку
        }
      })
      return element
    }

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
  set config(val) {
    super.config = val
    if ('stepX' in val) this._config.stepX = val.stepX
    if ('stepY' in val) this._config.stepY = val.stepY
    if ('label' in val) this._config.label.title = val.label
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
  get currentDataFrame() {
    let bundle = this
    let ixStart =
      bundle._data.length - bundle.shift - bundle.offset >= 0
        ? bundle._data.length - bundle.shift - bundle.offset
        : 0
    let ixFinish =
      ixStart + bundle.shift >= bundle._data.length
        ? bundle._data.length
        : ixStart + bundle.shift

    return bundle._data.slice(ixStart, ixFinish)
  }
  draw(data) {
    let bundle = this
    bundle.plotArea.draw(data)
  }
  clear() {
    let bundle = this
    bundle.plotArea.clear()
  }
  get scaleX() {
    return (
      this.plottingArea.width / this.shift
      //Math.abs(this.config.axisX.lim.max - this.config.axisX.lim.min)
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
    console.log('preload->', data)

    let limX = { min: 0, max: data.length } //{ min: Infinity, max: -Infinity }
    let limY = { min: Infinity, max: -Infinity }

    bundle._data.forEach((p) => {
      //limX.min = Math.min(p.x, limX.min)
      //limX.max = Math.max(p.x, limX.max)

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
    console.log('reload }=>', bundle._data)
    
    if (bundle._data.length === 0) bundle._data = [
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
      bundle.draw(bundle.currentDataFrame)
    } else {
      console.log('reload', 'never')
    }
  }
  scroll(offset) {
    let bundle = this

    if (bundle._data.length - (bundle.shift + (bundle.offset + offset)) <= 0) {
      console.log('Scroll NOT Left ->', bundle.offset, bundle.shift)
      return
    }

    if (bundle.shift + (bundle.offset + offset) <= 0) {
      console.log('Scroll NOT Right ->', bundle.offset, bundle.shift)
      return
    }

    if (offset > 0) {
      bundle.offset += offset
    } else if (offset < 0) {
      bundle.offset += offset
    }

    console.log('scroll ->', bundle.offset, bundle.shift)
    bundle.preload(bundle.currentDataFrame)
    bundle.clear()
    bundle.drawLimAxes()
    bundle.drawBasal()
    bundle.draw(bundle.currentDataFrame)
  }
  push(data) {
    let bundle = this
    bundle._data = bundle._data.concat(data)
    bundle.preload(bundle.currentDataFrame)
    bundle.clear()
    bundle.drawLimAxes()
    bundle.drawBasal()
    bundle.draw(bundle.currentDataFrame)
  }
}

