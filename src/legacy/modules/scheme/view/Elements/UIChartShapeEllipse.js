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
      
      
        const ellipse = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse') //<ellipse cx="100" cy="50" rx="100" ry="50" />
        ellipse.setAttribute('stroke', '#000000')
        ellipse.setAttribute('stroke-width', str)
        ellipse.setAttribute('fill', '#ffffff')
        ellipse.setAttribute('cx', bundle.frame.width/2)
        ellipse.setAttribute('cy', bundle.frame.height/2)
        ellipse.setAttribute('rx', (bundle.frame.width/2-str))
        ellipse.setAttribute('ry', (bundle.frame.height/2-str))

        const caption = document.createElementNS('http://www.w3.org/2000/svg', 'text') //<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle">TEXT</text>
        caption.setAttribute("dominant-baseline", "middle")
        caption.setAttribute("text-anchor", "middle")
        caption.setAttribute('x', '50%')
        caption.setAttribute('y', '50%')
        caption.style.fontSize = "13px"
        caption.textContent = ""

        svg.appendChild(ellipse)
        svg.appendChild(caption)
        
        el.append(svg)
        el.classList.add("element-holder")
      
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

          caption.style.fontSize = textSize + 'px'  
          caption.setAttribute('fill', textColor)
          caption.textContent = txtCaption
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