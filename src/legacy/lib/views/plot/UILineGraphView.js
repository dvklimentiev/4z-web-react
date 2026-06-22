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
      limits: {
        min: null,
        max: null,
        med: null,
      },
    })
    bundle._data = []
    bundle.offset = -10
    bundle.shift = 50

    //this.config = config
    this._data = []

    this.offset = -10
    this.shift = 50

   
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
    //   let element = document.createElement('canvas')
    //   element.width = bundle.config.width
    //   element.height = bundle.config.height
    //   element.style.position = 'absolute'
    //   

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

    //   element.drawLabel = (position, config = {}) => {
    //     const x = position.x
    //     const y = position.y

    //     context.font = config.font
    //     context.fillStyle = config.color
    //     context.textAlign = config.align
    //     context.fillText(config.title, x, y) // Draw the text
    //   }
      element.drawGrid = (config = {}) => {
        let stepX = bundle.config.stepX
        let stepY = bundle.config.stepY

        context.strokeStyle = '#0aa'
        context.lineWidth = 0.1

        for (
          var i = config.padding.left;
          i <= config.width - config.padding.right;
          i += stepX
        ) {
          //Вертикальные
          context.beginPath()
          context.moveTo(i, config.padding.top)
          context.lineTo(i, config.height - config.padding.bottom)
          context.closePath()
          context.stroke()
        }

        let n = Math.ceil(
          (config.height - config.padding.top - config.padding.bottom) / stepY,
        )

        let min = config?.min ?? 0,
          max = config?.max ?? 100
        let valStep = Math.ceil((max - min) / n)

        for (
          var i = 0;
          i <= n; //config.height - config.padding.top;
          i++
        ) {
          let posY = getY(min + i * valStep)

          if (posY > config.padding.top) {
            //Горизонтальные
            context.beginPath()
            context.moveTo(config.padding.left, posY)
            context.lineTo(config.width - config.padding.right, posY)
            context.closePath()
            context.stroke()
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
            let date = new Date(Date.parse(bundle.currentDataFrame[i]?.x))
            const val = new Intl.DateTimeFormat('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            }).format(date)

            if (val) {
              let posX = getX(i) //position.padding.left + i * stepX
              let posY = position.height - (position.padding.bottom * 3) / 4
              context.fillText(val, posX, posY)
            }
          }
        }
      }
      element.drawDashAxie = (x0, y0, x1, y1, c, w) => {
        context.beginPath()
        context.setLineDash([10, 5])
        context.strokeStyle = c
        context.lineWidth = w
        context.moveTo(x0, y0)
        context.lineTo(x1, y1)
        context.stroke()
        context.setLineDash([])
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
  set config(val) {
    super.config = val
    //if ('width' in val) this._config.width = val.width
    //if ('height' in val) this._config.height = val.height
    if ('stepX' in val) this._config.stepX = val.stepX
    if ('stepY' in val) this._config.stepY = val.stepY
    if ('label' in val) this._config.label.title = val.label
    //if ('axisXlegend' in val) this._config.axisX.legend = val.axisXlegend
    //if ('axisYlegend' in val) this._config.axisY.legend = val.axisYlegend
    if ('limMax' in val) this._config.limits.max = val.limMax
    if ('limMin' in val) this._config.limits.min = val.limMin
    if ('limMed' in val) this._config.limits.med = val.limMed
    console.log('set_config =', this.config)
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
//   get plottingArea() {
//     return {
//       x0: this.config.padding.left,
//       y0: this.config.height - this.config.padding.bottom,
//       width: Math.abs(
//         this.config.width -
//           (this.config.padding.left + this.config.padding.right),
//       ),
//       height: Math.abs(
//         this.config.height -
//           (this.config.padding.top + this.config.padding.bottom),
//       ),
//     }
//   }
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
  }
  reload() {
    let bundle = this
    if (bundle._data instanceof Array) {
      bundle.preload(bundle.currentDataFrame)
      bundle.clear()
      bundle.drawLimAxes()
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
    bundle.draw(bundle.currentDataFrame)
  }
  push(data) {
    let bundle = this
    bundle._data = bundle._data.concat(data)
    bundle.preload(bundle.currentDataFrame)
    bundle.clear()
    bundle.drawLimAxes()
    bundle.draw(bundle.currentDataFrame)
  }
}

/*
class UILineGraphView extends UIDecartPlotView {
  constructor(config = { width: 400, height: 260 }) {
    super(config)
    let bundle = this
    bundle._config = Object.assign({}, bundle._config, {
      stepX: 20,
      stepY: 20,
      limits: {
        min: null,
        max: null,
        med: null,
      },
    })
    bundle._data = []
    bundle.offset = -10
    bundle.shift = 50

    // function createTooltip(config = {}) {
    //   let tooltip = document.createElement('canvas')
    //   tooltip.width = 30
    //   tooltip.height = 15
    //   tooltip.style.position = 'absolute'
    //   tooltip.style.borderWidth = '1px'
    //   tooltip.style.borderColor = '#000'
    //   tooltip.style.borderStyle = 'solid'
    //   tooltip.style.borderRadius = '8px'
    //   tooltip.style.backgroundColor = '#000'
    //   tooltip.style.display = 'none'

    //   var tipctx = tooltip.getContext('2d')
    //   tipctx.textAlign = 'center'
    //   tipctx.clearRect(0, 0, tooltip.width, tooltip.height)
    //   tipctx.fillStyle = '#fff'
    //   tipctx.textAlign = 'center'

    //   tipctx.fillText('100', tooltip.width / 2, 10)

    //   tooltip.show = (e) => {
    //     tooltip.style.left = `${e.x}px`
    //     tooltip.style.top = `${e.y}px`
    //     tooltip.style.display = 'block'
    //     tipctx.clearRect(0, 0, tooltip.width, tooltip.height)
    //     tipctx.fillStyle = '#fff'
    //     tipctx.textAlign = 'center'
    //     tipctx.fillText(parseInt(e.val), tooltip.width / 2, 10)
    //   }
    //   tooltip.hide = () => {
    //     tooltip.style.display = 'none'
    //   }
    //   return tooltip
    // }

    function updatePlotArea(element) {
      let bundle = this
      let context = element.getContext('2d')
      
      element.drawDashAxie = (x0, y0, x1, y1, c, w) => {
        context.beginPath()
        context.setLineDash([10, 5])
        context.strokeStyle = c
        context.lineWidth = w
        context.moveTo(x0, y0)
        context.lineTo(x1, y1)
        context.stroke()
        context.setLineDash([])
      }
      element.drawLimAxes = (config = {}) => {
        if (config?.max) {
          //--== MAX ==--
          let cMaxY = element.getY(config.max)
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
          let cMinY = element.getY(config.min)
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
          let cMedY = element.element.getY(config.med)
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
      //element.clear = () => {
        //element.clear()
        //let config = this._config
        //element.width = config.width
        //element.height = config.height
        //context.clearRect(0, 0, config.width, config.height)

        // element.drawAxes({
        //   width: config.width,
        //   height: config.height,
        //   padding: config.padding,
        // })
        // element.axisLegend(
        //   {
        //     x: config.width / 2,
        //     y: config.height - config.padding.bottom / 4,
        //   },
        //   config.axisX,
        // )
        // element.axisLegend(
        //   {
        //     x: -config.height / 2,
        //     y: config.padding.left / 4,
        //     rotate: -90.0,
        //   },
        //   config.axisY,
        // )
        // element.axisPointsLegentX(
        //   {
        //     width: config.width,
        //     height: config.height,
        //     padding: config.padding,
        //   },
        //   config.axisX,
        // )
        // element.axisPointsLegentY(
        //   {
        //     width: config.width,
        //     height: config.height,
        //     padding: config.padding,
        //     max: config.axisY.lim.max,
        //     min: config.axisY.lim.min,
        //   },
        //   config.axisY,
        // )
        // element.drawGrid({
        //   width: config.width,
        //   height: config.height,
        //   padding: config.padding,
        //   max: config.axisY.lim.max,
        //   min: config.axisY.lim.min,
        // })
        // element.drawLabel(
        //   {
        //     x: config.width / 2,
        //     y: config.padding.top / 2,
        //   },
        //   config.label,
        // )
      //}
      element.draw = (data) => {
        if (!(data instanceof Array) || data.length === 0) return

        let cX = 0 //data[0].x
        let cY = data[0].y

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
              context.moveTo(element.getX(cX), element.getY(cY))
              context.lineTo(element.getX(cX), element.getY(y))
              context.lineTo(element.getX(x), element.getY(y))
              context.stroke()
              cX = x
              cY = y
            } else if (y < limMax && y > limMin) {
              // а стало нормой
              context.beginPath()
              let color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(cY))
              context.lineTo(element.getX(cX), element.getY(limMax))
              context.stroke()

              context.beginPath()
              context.moveTo(element.getX(cX), element.getY(limMax))
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.lineTo(element.getX(cX), element.getY(y))
              context.lineTo(element.getX(x), element.getY(y))
              context.stroke()

              cX = x
              cY = y
            } else if (y <= limMin) {
              //стало превышением снизу
              context.beginPath()
              let color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(cY))
              context.lineTo(element.getX(cX), element.getY(limMax))
              context.stroke()

              context.beginPath()
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(element.getX(cX), element.getY(limMax))
              context.lineTo(element.getX(cX), element.getY(limMin))
              context.stroke()

              context.beginPath()
              color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(limMin))
              context.lineTo(element.getX(cX), element.getY(y))
              context.stroke()

              context.beginPath()
              color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(element.getX(cX), element.getY(y))
              context.lineTo(element.getX(x), element.getY(y))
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
              context.moveTo(element.getX(cX), element.getY(cY))
              context.lineTo(element.getX(cX), element.getY(limMin))
              context.stroke()

              context.beginPath()
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(element.getX(cX), element.getY(limMin))
              context.lineTo(element.getX(cX), element.getY(limMax))
              context.stroke()

              context.beginPath()
              color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(limMax))
              context.lineTo(element.getX(cX), element.getY(y))
              context.stroke()

              context.beginPath()
              color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(y))
              context.lineTo(element.getX(x), element.getY(y))
              context.stroke()

              cX = x
              cY = y
            } else if (y < limMax && y > limMin) {
              //стало в пределах нормы
              context.beginPath()
              let color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(cY))
              context.lineTo(element.getX(cX), element.getY(limMin))
              context.stroke()

              context.beginPath()
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(element.getX(cX), element.getY(limMin))
              context.lineTo(element.getX(cX), element.getY(y))
              context.stroke()

              context.beginPath()
              color = 'grey'
              context.strokeStyle = color
              context.lineWidth = 0.5
              context.moveTo(element.getX(cX), element.getY(y))
              context.lineTo(element.getX(x), element.getY(y))
              context.stroke()

              cX = x
              cY = y
            } else if (y <= limMin) {
              //стало превышением снизу
              context.beginPath()
              let color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(cY))
              context.lineTo(element.getX(cX), element.getY(y))
              context.stroke()

              context.beginPath()
              color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(y))
              context.lineTo(element.getX(x), element.getY(y))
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
              context.moveTo(element.getX(cX), element.getY(cY))
              context.lineTo(element.getX(cX), element.getY(limMax))
              context.stroke()

              context.beginPath()
              color = 'red'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(limMax))
              context.lineTo(element.getX(cX), element.getY(y))
              context.lineTo(element.getX(x), element.getY(y))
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
              context.moveTo(element.getX(cX), element.getY(cY))
              context.lineTo(element.getX(cX), element.getY(limMin))
              context.stroke()

              context.beginPath()
              color = 'blue'
              context.strokeStyle = color
              context.lineWidth = 1.5
              context.moveTo(element.getX(cX), element.getY(limMin))
              context.lineTo(element.getX(cX), element.getY(y))
              context.lineTo(element.getX(x), element.getY(y))
              context.stroke()

              cX = x
              cY = y
            } else {
              //осталось в норме
              //console.log('осталось в норме', cY, y, limMax, limMin)
              let color = 'grey'
              context.beginPath()
              context.moveTo(element.getX(cX), element.getY(cY))
              context.lineTo(element.getX(cX), element.getY(y))
              context.lineTo(element.getX(x), element.getY(y))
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
    //   element.addEventListener('mousemove', (e) => {
    //     const rect = element.getBoundingClientRect()
    //     // Вычисляем точные координаты курсора X и Y внутри холста
    //     const mouseX = e.clientX - rect.left
    //     const mouseY = e.clientY - rect.top
    //     let radius = 5

    //     let hoveredPoint = { p: null, ix: null }

    //     // Проверяем, попал ли курсор в какую-либо точку
    //     bundle.currentDataFrame.forEach((p, ix) => {
    //       // Вычисляем расстояние между курсором и центром точки
    //       const dist = Math.sqrt(
    //         (mouseX - element.getX(ix)) ** 2 + (mouseY - element.getY(p.y)) ** 2,
    //       )
    //       if (dist < radius) {
    //         hoveredPoint = { p: p, ix: ix }
    //       }
    //     })

    //     if (hoveredPoint?.ix !== null) {
    //       // Меняем курсор мыши на "указатель"
    //       element.style.cursor = 'pointer'
    //       bundle.emit('over', {
    //         x: element.getX(hoveredPoint.ix),
    //         y: element.getY(hoveredPoint.p.y),
    //         val: hoveredPoint.p.y,
    //       })
    //     } else {
    //       element.style.cursor = 'default'
    //       bundle.emit('leave', null)
    //       //tooltip.style.display = 'none' // Прячем подсказку
    //     }
    //   })
      return element
    }

    //bundle.tooltip = createTooltip.apply(this)
    //bundle.element.appendChild(bundle.tooltip)

    // bundle.plotArea = updatePlotArea.apply(bundle, [bundle.plotArea])
    // bundle.plotArea.clear()
    
    bundle.element.appendChild(bundle.plotArea)
    console.log('bundle.plotArea ELEMENT>==--->', bundle.element)
    
    // // bundle.on('over', (e) => {
    // //   bundle.tooltip.show(e)
    // // })
    // // bundle.on('leave', () => {
    // //   bundle.tooltip.hide()
    // // })
    // if (config instanceof Object) {
    //   bundle.config = config
    // }
  }
  drawLimAxes() {
    let bundle = this
    let config = bundle._config

    // bundle.plotArea.drawLimAxes({
    //   max: config.limits.max,
    //   min: config.limits.min,
    //   med: config.limits.med,
    //   width: config.width,
    //   height: config.height,
    //   padding: config.padding,
    // })
  }
  set config(val) {
    super.config = val
    if ('stepX' in val) this._config.stepX = val.stepX
    if ('stepY' in val) this._config.stepY = val.stepY
    if ('axisXlegend' in val) this._config.axisX.legend = val.axisXlegend
    if ('axisYlegend' in val) this._config.axisY.legend = val.axisYlegend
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
  get plottingArea() {
    let bundle = this
    return {
      x0: bundle.config.padding.left,
      y0: bundle.config.height - bundle.config.padding.bottom,
      width: Math.abs(
        bundle.config.width -
          (bundle.config.padding.left + bundle.config.padding.right),
      ),
      height: Math.abs(
        bundle.config.height -
          (bundle.config.padding.top + bundle.config.padding.bottom),
      ),
    }
  }
  get scaleX() {
    return (
      this.plottingArea.width / this.shift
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
  }
  reload() {
    let bundle = this
    if (bundle._data instanceof Array) {
    //   bundle.preload(bundle.currentDataFrame)
    //   bundle.clear()
    //   bundle.drawLimAxes()
    //   bundle.draw(bundle.currentDataFrame)
    console.log(">>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>")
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
    bundle.draw(bundle.currentDataFrame)
  }
  push(data) {
    let bundle = this
    bundle._data = bundle._data.concat(data)
    bundle.preload(bundle.currentDataFrame)
    bundle.clear()
    bundle.drawLimAxes()
    bundle.draw(bundle.currentDataFrame)
  }
} 
  */