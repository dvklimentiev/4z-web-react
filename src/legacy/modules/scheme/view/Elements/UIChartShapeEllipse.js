import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'

export default class UIChartShapeEllipse extends UIChartNode {
    constructor(){
      super()
      let bundle = this
      bundle._frame = new VFrame(null, null, 100, 100)

      bundle.type = "ShapeEllipse"
      bundle._parameters = Object.assign(bundle._parameters, {
        "caption":    {caption: {ru: "Заголовок", en: "Caption"},   type: "string",   value: "Ellipse",   export: true},
        "textSize":   {caption: {ru: "Шрифт", en: "Font"},          type: "int",      value: 13,  min: 6, max: 32,  export: false},
        "textColor":  {caption: {ru: "Цвет", en: "Color"},          type: "string",   value: "#0985ff",   export: false},
        "bgColor":    {caption: {ru: "Фон",  en: "Background"},     type: "string",   value: "#ffffff",   export: false},
        "strColor":   {caption: {ru: "Граница", en: "Stroke"},      type: "string",   value: "#000000",   export: false},
        "strWidth":   {caption: {ru: "Толщина", en: "Width"},       type: "int",      value: 2,           export: false},
      })

      bundle.redraw()
    }
    redraw() {
      let bundle = this
      bundle.element = updateElement.apply(bundle, [bundle.element])

      function updateElement(el){
        let bundle = this
        let str = bundle.getParameter("strWidth")

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        svg.setAttribute('width', bundle.frame.width)
        svg.setAttribute('height', bundle.frame.height) 
        svg.setAttribute('viewBox', `0 0 ${bundle.frame.width} ${bundle.frame.height}`) 
        svg.setAttribute('preserveAspectRatio', 'none') 
        svg.setAttribute('version', '1.1')
      
        const ellipse = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse')
        ellipse.setAttribute('stroke', '#000000')
        ellipse.setAttribute('stroke-width', str)
        ellipse.setAttribute('fill', '#ffffff')
        ellipse.setAttribute('cx', bundle.frame.width/2)
        ellipse.setAttribute('cy', bundle.frame.height/2)
        ellipse.setAttribute('rx', (bundle.frame.width/2-str))
        ellipse.setAttribute('ry', (bundle.frame.height/2-str))

        const caption = document.createElementNS('http://www.w3.org/2000/svg', 'text')
        caption.setAttribute("dominant-baseline", "middle")
        caption.setAttribute("text-anchor", "middle")
        caption.setAttribute('x', '50%')
        caption.setAttribute('y', '50%')
        caption.style.fontSize = "13px"

        svg.appendChild(ellipse)
        svg.appendChild(caption)
        
        el.append(svg)
        el.classList.add("element-holder")

        // Разбиение текста по словам с учётом примерной ширины
        function wrapText(text, maxWidth, fontSize) {
          if (!text) return []
          const words = String(text).split(/\s+/)
          const lines = []
          let current = ""
          const charWidth = fontSize * 0.55 // грубая оценка ширины символа
          const maxChars = Math.floor(maxWidth / charWidth)
          for (let w of words) {
            const candidate = current ? current + " " + w : w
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

        // Перерисовка текста внутри <text> через <tspan>
        function renderCaption(text, fontSize, color, maxWidth) {
          caption.innerHTML = ""
          caption.style.fontSize = fontSize + "px"
          caption.setAttribute('fill', color)

          const lines = wrapText(text, maxWidth, fontSize)
          const lineHeight = fontSize * 1.2
          const totalHeight = lines.length * lineHeight
          // Смещение первой строки вверх, чтобы весь блок был отцентрован по y=50%
          const firstDy = -totalHeight / 2 + lineHeight * 0.75

          lines.forEach((line, i) => {
            const tspan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan')
            tspan.setAttribute('x', '50%')
            tspan.setAttribute('dy', i === 0 ? firstDy + 'px' : lineHeight + 'px')
            tspan.textContent = line
            caption.appendChild(tspan)
          })
        }
      
        function handleResizeElement(e){
          let w=0, h=0
          if (!(e instanceof VFrame)) throw new Error("Wrong value parameter")
          w = e.width
          h = e.height
          
          el.style.left = e.x + 'px'
          el.style.top = e.y + 'px'
          el.style.width = w + 'px'   
          el.style.height = h + 'px'      
          
          svg.setAttribute('width', w)
          svg.setAttribute('height', h) 
          svg.setAttribute('viewBox', `0 0 ${w} ${h}`) 

          ellipse.setAttribute('cx', w/2)
          ellipse.setAttribute('cy', h/2)
          ellipse.setAttribute('rx', (w/2-2))
          ellipse.setAttribute('ry', (h/2-2))
        }

        el.onresize = handleResizeElement
      
        el.configure = function(options) {
          let bgColor     = bundle.getParameter("bgColor")
          let strColor    = bundle.getParameter("strColor")
          let txtCaption  = bundle.getParameter("caption")
          let textSize    = bundle.getParameter("textSize")
          let textColor   = bundle.getParameter("textColor")
          let strWidth    = bundle.getParameter("strWidth")

          ellipse.setAttribute('fill', bgColor)
          ellipse.setAttribute('stroke', strColor)
          ellipse.setAttribute('stroke-width', strWidth)

          // Ограничиваем ширину текста на ~70% ширины эллипса (вписываем в круг)
          const maxTextWidth = bundle.frame.width * 0.7
          renderCaption(txtCaption, textSize, textColor, maxTextWidth)
        }

        return el
      }
    }
    configure(){
      super.configure()
      let bundle = this
      if (bundle.element) bundle.element.configure()
    }
  }