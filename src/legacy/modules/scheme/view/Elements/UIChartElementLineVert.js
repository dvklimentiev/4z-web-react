import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'

export default class UIChartElementLineVert extends UIChartNode {
    constructor(){
        super()
        let bundle = this
        bundle._frame = new VFrame(0, 0, 20, 100)
		    bundle.type = "LineVert"
        bundle._parameters = Object.assign(bundle._parameters, {
          "strColor":   {caption: {ru: "Цвет", en: "Color"},       type: "string",  value: "#000000",   export: false},
          "strWidth":   {caption: {ru: "Толщина", en: "Width"},   type: "int",  value: 2,   export: false},
          //"arrowStart": {caption: {ru: "Начало", en: "Start"},   type: "boolean",  value: false,   export: false},
          "arrowEnd":   {caption: {ru: "Конец", en: "End"},   type: "boolean",  value: false,   export: false},
        })

		    bundle.element = updateElement(bundle.element)
       
        function updateElement(el){
            
         
          el.classList.add("element-holder")
			    el.style.width = bundle.frame.width + 'px'
			    el.style.height = bundle.frame.height + 'px'
        
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          svg.setAttribute('width', bundle.frame.width)
          svg.setAttribute('height', bundle.frame.height) 
          svg.setAttribute('viewBox', `0 0 ${bundle.frame.width} ${bundle.frame.height}`) 
          svg.setAttribute('preserveAspectRatio', 'none') 
          svg.setAttribute('version', '1.1')

          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line')
          line.setAttribute('stroke', bundle.getParameter("strColor"))
			    line.setAttribute('stroke-width', bundle.getParameter("strWidth"))
			    
          svg.appendChild(line)
			
          el.append(svg)
			    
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
            line.setAttribute('x1', w/2)
            line.setAttribute('y1', 0)
            line.setAttribute('x2', w/2)
            line.setAttribute('y2', h)
          }
  
          el.onresize = handleResizeElement

          el.configure = function() {
            let strColor = bundle.getParameter("strColor") 
            let strWidth = bundle.getParameter("strWidth")
            let arrowEnd = bundle.getParameter("arrowEnd")

            line.setAttribute('stroke', strColor)
            line.setAttribute('stroke-width', strWidth)
            if (arrowEnd) line.setAttribute('marker-end', 'url(#arrow)')
            else line.removeAttribute('marker-end')
          }

          el.onresize(bundle.frame)

          return el
        }
    }
    configure(){
      super.configure()
		  let bundle = this
		  if (bundle.element) bundle.element.configure()
		}
  } 