import UIChartNode from './UIChartNode.js'
import VFrame from '../../model/VFrame.js'

export default class UIChartElementBurner extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 100, 100)
    bundle.type = 'Burner'
    bundle._parameters = Object.assign(bundle._parameters, {
      caption: {
        caption: { ru: 'Текст', en: 'Caption' },
        type: 'string',
        value: 'Burner',
        export: true,
      },
      textSize: {
        caption: { ru: 'Шрифт', en: 'Font' },
        type: 'int',
        value: 12,
        min: 6,
        max: 32,
        export: false,
      },
      textColor: {
        caption: { ru: 'Цвет', en: 'Color' },
        type: 'string',
        value: '#000000',
        export: false,
      },
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '100')
      svg.setAttribute('height', '100')
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '0 0 100 100')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      const path = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'path',
      )
      path.setAttribute('fill', 'none')
      path.setAttribute('stroke', 'black')
      path.setAttribute('stroke-width', '2')
      svg.appendChild(path)

      const caption = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'text',
      )
      caption.setAttribute('dominant-baseline', 'middle')
      caption.setAttribute('text-anchor', 'middle')
      caption.style.fontSize = '12px'
      svg.appendChild(caption)

      el.append(svg)
      el.classList.add('element-holder')
      el.style.width = 100 + 'px'
      el.style.height = 100 + 'px'

      // --- Утилиты для текста ---
      function wrapText(text, maxWidth, fontSize) {
        if (!text) return []
        const words = String(text).split(/\s+/)
        const lines = []
        let current = ''
        const charWidth = fontSize * 0.55
        const maxChars = Math.floor(maxWidth / charWidth)
        for (let w of words) {
          const candidate = current ? current + ' ' + w : w
          if (candidate.length <= maxChars) {
            current = candidate
          } else {
            if (current) lines.push(current)
            current = w
          }
        }
        if (current) lines.push(current)
        return lines
      }

      function renderCaption(text, fontSize, color, maxWidth) {
        caption.innerHTML = ''
        caption.style.fontSize = fontSize + 'px'
        caption.setAttribute('fill', color)

        const lines = wrapText(text, maxWidth, fontSize)
        const lineHeight = fontSize * 1.2
        const totalHeight = lines.length * lineHeight
        const firstDy = -totalHeight / 2 + lineHeight * 0.75

        lines.forEach((line, i) => {
          const tspan = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'tspan',
          )
          tspan.setAttribute('x', caption.getAttribute('x'))
          tspan.setAttribute('dy', i === 0 ? firstDy + 'px' : lineHeight + 'px')
          tspan.textContent = line
          caption.appendChild(tspan)
        })
      }

      function buildBurnerPath(w, h, str) {
        const cx = w * 0.3
        const cy = h * 0.5
        const rx = Math.max(w * 0.3 - str, 1)
        const ry = Math.max(h * 0.5 - str, 1)

        // верхняя точка эллипса (верх круга)
        const topX = cx
        const topY = cy - ry

        // нижняя линия (70% радиуса вниз от верхней точки)
        const yBottom = cy - ry * 0.3
        const dxArc = rx * Math.sqrt(1 - 0.09) // ≈ 0.954 * rx
        const arcX = cx + dxArc
        const arcY = yBottom

        // правая стенка
        const rightX = cx + 2 * rx
        const rightTopY = topY
        const rightBottomY = yBottom

        return [
          `M ${topX} ${topY}`,
          `A ${rx} ${ry} 0 1 0 ${arcX} ${arcY}`,
          `L ${rightX} ${rightBottomY}`,
          `L ${rightX} ${rightTopY}`,
          `Z`,
        ].join(' ')
      }

      function handleResizeElement(e) {
        let w = 0,
          h = 0
        if (!(e instanceof VFrame)) throw new Error('Wrong value parameter')
        w = e.width
        h = e.height

        el.style.left = e.x + 'px'
        el.style.top = e.y + 'px'
        el.style.width = w + 'px'
        el.style.height = h + 'px'

        svg.setAttribute('width', w)
        svg.setAttribute('height', h)
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`)

        path.setAttribute('d', buildBurnerPath(w, h, 2))

        // текст — в центр круга
        caption.setAttribute('x', w * 0.3 + '')
        caption.setAttribute('y', h * 0.5 + '')

        const maxTextWidth = w * 0.5
        const txtCaption = bundle.getParameter('caption')
        const textSize = bundle.getParameter('textSize')
        const textColor = bundle.getParameter('textColor')
        renderCaption(txtCaption, textSize, textColor, maxTextWidth)
      }

      el.onresize = handleResizeElement

      el.configure = function () {
        const w = bundle.frame.width
        const h = bundle.frame.height
        path.setAttribute('d', buildBurnerPath(w, h, 2))
        caption.setAttribute('x', w * 0.3 + '')
        caption.setAttribute('y', h * 0.5 + '')

        const txtCaption = bundle.getParameter('caption')
        const textSize = bundle.getParameter('textSize')
        const textColor = bundle.getParameter('textColor')

        const maxTextWidth = w * 0.5
        renderCaption(txtCaption, textSize, textColor, maxTextWidth)
      }

      // начальная отрисовка
      el.onresize(bundle._frame)
      el.configure()

      return el
    }
  }

  configure() {
    super.configure()
    let bundle = this
    if (bundle.element) bundle.element.configure()
  }
}
