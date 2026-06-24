import UIPolarPlotView from './UIPolarPlotView'
import UIView from 'UIKit/View'
import './main.scss'

export default class UIPieChartView extends UIPolarPlotView {
  constructor(config = { width: 400, height: 260 }) {
    super(config)
    let bundle = this

    bundle._config = Object.assign({}, bundle._config, {
      legends: {
        font: '12px Arial',
        color: 'black',
        align: 'start',
      },
    })

    bundle._data = []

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
        context.arc(centerX, centerY, length, a0, a1)
        context.lineTo(x3, y3)
        context.arc(centerX, centerY, holeR, a1, a0, true)
        context.closePath()
        context.stroke()
        context.fill()
      }
      element.drawValue = (a, v) => {
        const centerX = bundle.plottingArea.centerX
        const centerY = bundle.plottingArea.centerY
        const length =
          Math.min(bundle.plottingArea.width, bundle.plottingArea.height) / 2

        const x = centerX + length * Math.cos(a) * 0.8
        const y = centerY + length * Math.sin(a) * 0.8

        context.strokeStyle = '#fff'
        context.fillStyle = '#000'
        context.lineWidth = 0.5
        context.textAlign = 'center'

        // 1. Измеряем ширину текста, чтобы фон подошел по размеру
        const textWidth = context.measureText(v).width

        // 2. Рисуем фоновый прямоугольник
        context.fillStyle = 'yellow'
        //context.fillRect(x - (textWidth / 2 + 5), y - 15, textWidth + 10, 20) // Координаты и размеры
        context.fillStyle = 'black'
        context.fillText(v, x, y)
      }
      element.draw = (data, config = {}) => {
        let s0 = 0
        let s1 = 0
        let hole = config?.hole ?? 0
        let displayValues = config?.displayValues ?? true

        for (let i = 0; i < data.length; i++) {
          s1 += data[i].value / bundle.sumDataFrame
          element.drawSegment(
            getAngle(s0),
            getAngle(s1),
            data[i].color ?? bundle.colors[i % 9],
            hole,
          )
          if (displayValues)
            element.drawValue(getAngle((s0 + s1) / 2), data[i].value)
          s0 = s1
        }
      }
      // Обработчик движения мыши
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect()
        const length =
          Math.min(bundle.plottingArea.width, bundle.plottingArea.height) / 2
        const centerX = bundle.plottingArea.centerX
        const centerY = bundle.plottingArea.centerY
        // Вычисляем точные координаты курсора X и Y внутри холста
        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top

        let hoveredPoint = { p: null, ix: null }
        let s0 = 0
        let s1 = 0

        // // Проверяем, попал ли курсор в какую-либо точку
        bundle.dataSource.forEach((it, ix) => {
          s1 += it.value / bundle.sumDataFrame
          let r = Math.sqrt((mouseX - centerX) ** 2 + (mouseY - centerY) ** 2)
          let a = Math.atan(
            Math.abs(mouseY - centerY) / Math.abs(mouseX - centerX),
          )
          if (mouseY >= centerY && mouseX < centerX) {
            a += Math.PI / 2
          } else if (mouseY < centerY && mouseX < centerX) {
            a += Math.PI
          } else if (mouseY < centerY && mouseX > centerX) {
            a += (3 * Math.PI) / 2
          }
          if (r < length && a > getAngle(s0) && a < getAngle(s1))
            hoveredPoint = { p: it, ix: ix }
          s0 = s1
        })

        if (hoveredPoint?.ix !== null) {
          // Меняем курсор мыши на "указатель"
          element.style.cursor = 'pointer'
          bundle.emit('over', {
            x: mouseX,
            y: mouseY,
            val: hoveredPoint.p.value,
          })
        } else {
          element.style.cursor = 'default'
          bundle.emit('leave', null)
        }
      })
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
  set config(val) {
    super.config = val
    if ('hole' in val) this._config.hole = val.hole
    if ('displayValues' in val) this._config.displayValues = val.displayValues

    if ('stepF' in val) this._config.stepF = val.stepF
    if ('stepR' in val) this._config.stepR = val.stepR
    if ('label' in val) this._config.label.title = val.label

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
  get sumDataFrame() {
    let bundle = this
    return bundle._data.reduce((acc, it) => acc + it.value, 0)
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
    let bundle = this
  }
  reload() {
    let bundle = this

    if (bundle._data.length === 0)
      bundle._data = [
        {
          value: 12,
          legend: 'Green 1',
          color: 'green',
        },
        {
          value: 25,
          legend: 'Red 1',
          color: 'red',
        },
        {
          value: 31,
          legend: 'Blue 1',
          color: 'blue',
        },
        {
          value: 20,
          legend: 'Yellow 1',
          color: 'yellow',
        },
        {
          value: 20,
          legend: 'Grey 1',
          color: 'grey',
        },
      ]

    if (bundle._data instanceof Array) {
      bundle.preload(bundle.dataSource)
      bundle.clear()
      
      bundle.draw(bundle.dataSource)
      //bundle.drawGrid()
      bundle.drawLegends(bundle.dataSource)
    } else {
      console.log('reload', 'never')
    }
  }
}
