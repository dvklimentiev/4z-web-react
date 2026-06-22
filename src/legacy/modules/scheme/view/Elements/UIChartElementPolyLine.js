import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'


export default class UIChartElementPolyLine extends UIChartNode {
    constructor(){
        super()
        let bundle = this
        bundle._frame = new VFrame(null, null, 100, 100)

		    bundle.type = "PolyLine"
        bundle._parameters = Object.assign(bundle._parameters, {
          "strColor":   {caption: {ru: "Цвет", en: "Color"},       type: "string",  value: "#000000",   export: false},
          "strWidth":   {caption: {ru: "Толщина", en: "Width"},   type: "int",  value: 2,   export: false},
          //"arrowStart": {caption: {ru: "Начало", en: "Start"},   type: "boolean",  value: false,   export: false},
          "arrowEnd":   {caption: {ru: "Конец", en: "End"},   type: "boolean",  value: false,   export: false},
          "mirror":     {caption: {ru: "Отраженрие", en: "Mirror"},   type: "boolean",  value: false,  export: false},
          "ratio":     {caption: {ru: "Соотношение", en: "Ratio"},   type: "int",  value: 50, min: 0, max: 100,  export: false},
        })
		    bundle.element = updateElement(bundle.element)
        
        function updateElement(el){    
         
          el.classList.add("element-holder")

          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
          svg.setAttribute('width', bundle._frame.width)
          svg.setAttribute('height', bundle._frame.height) 
          svg.setAttribute('viewBox', `0 0 ${bundle._frame.width} ${bundle._frame.height}`) 
          svg.setAttribute('preserveAspectRatio', 'none') 
          svg.setAttribute('version', '1.1')

          const line = document.createElementNS('http://www.w3.org/2000/svg', 'path')
          line.setAttribute('fill', "none")
			    line.setAttribute('stroke', bundle.getParameter("strColor"))
			    line.setAttribute('stroke-width', bundle.getParameter("strWidth"))
			    
          svg.appendChild(line)
			
          el.append(svg)
			    
          function handleResizeElement(e){
            if (!(e instanceof VFrame)) throw new Error("Wrong value parameter")
            
            let w=0, h=0
            let str = bundle.getParameter("strWidth")
            let r = 100/bundle.getParameter("ratio")
            let m = bundle.getParameter("mirror")

            w = e.width
            h = e.height
                             
            el.style.left = e.x + 'px'
            el.style.top = e.y + 'px'
            el.style.width = w + 'px'   
            el.style.height = h + 'px'      

            svg.setAttribute('width', w)
            svg.setAttribute('height', h) 
            svg.setAttribute('viewBox', `0 0 ${w} ${h}`) 
            
            line.setAttribute('d', `M 0 ${str} L ${w/r} ${str} L ${w/r} ${h-str} L ${w} ${h-str}`)
            _rebuild(w, h, str, r, m)
          }
          function _rebuild(w, h, str, r, m) {
            if (!m) line.setAttribute('d', `M 0 ${str} L ${w/r} ${str} L ${w/r} ${h-str} L ${w} ${h-str}`)
            else line.setAttribute('d', `M 0 ${h-str} L ${w/r} ${h-str} L ${w/r} ${str} L ${w} ${str}`)
          }
  
          el.onresize = handleResizeElement

          el.configure = function() {
            let strColor = bundle.getParameter("strColor") 
            let sw = bundle.getParameter("strWidth")
            let r = 100/bundle.getParameter("ratio")
            let m = bundle.getParameter("mirror")

            line.setAttribute('stroke-width', sw)
            line.setAttribute('stroke', strColor)
            _rebuild(bundle.frame.width, bundle.frame.height, sw, r, m)
            
            //  if ("arrowEnd" in options && options.arrowEnd) line.setAttribute('marker-end', 'url(#arrow)')
            //  else if ("arrowEnd" in options && !options.arrowEnd) line.removeAttribute('marker-end')
              
          }
          

          //el.onresize(frame)

          return el
        }
    }
    configure(){
      super.configure()
		  let bundle = this
		  if (bundle.element) bundle.element.configure()
		}
  }