import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'

export default class UIChartShapeTriangle extends UIChartNode {
    constructor(){
        super()
        let bundle = this
        bundle._frame = new VFrame(null, null, 100, 100)

		bundle.type = "ShapeTriangle"
        bundle._parameters = Object.assign(bundle._parameters, {
            "caption":    {caption: {ru: "Заголовок", en: "Caption"},   type: "string",   value: "Triangle",    export: true},
            "textSize":   {caption: {ru: "Шрифт", en: "Font"},          type: "int",      value: 13,  min: 6, max: 32,  export: false},
            "textColor":  {caption: {ru: "Цвет", en: "Color"},          type: "string",   value: "#0985ff",   export: false},
            "bgColor":    {caption: {ru: "Фон",  en: "Background"},     type: "string",   value: "#ffffff",   export: false},
            "strColor":   {caption: {ru: "Граница", en: "Stroke"},      type: "string",  value: "#000000",   export: false},
            "strWidth":   {caption: {ru: "Толщина", en: "Width"},       type: "int",      value: 2,           export: false},
            "mirror":     {caption: {ru: "Отраженрие", en: "Mirror"},   type: "boolean",  value: false,  export: false},
        })

        bundle.redraw()
    }
    redraw(){
        let bundle = this
        bundle.element = updateElement.apply(bundle, [bundle.element])    
        function updateElement(el){
            let bundle = this
            let str = bundle.getParameter("strWidth")
            bundle.frame = new VFrame(null, null, 100, 100)
            console.log("===>", bundle.frame)
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
            svg.setAttribute('width', bundle.frame.width)
            svg.setAttribute('height', bundle.frame.height) 
            svg.setAttribute('viewBox', `0 0 ${bundle.frame.width} ${bundle.frame.height}`) 
            svg.setAttribute('preserveAspectRatio', 'none') 
            svg.setAttribute('version', '1.1')

            const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon')//polygon points="100,10 150,190 50,190"
            polygon.setAttribute('stroke', '#000000')
			polygon.setAttribute('stroke-width', str)
            polygon.setAttribute('fill', '#ffffff')
            polygon.setAttribute('points', `${str}, ${(bundle.frame.height-str)} ${bundle.frame.width/2}, ${str} ${(bundle.frame.width-str)}, ${bundle.frame.height-str}`)
      
        
            const caption = document.createElementNS('http://www.w3.org/2000/svg', 'text')
            caption.setAttribute("dominant-baseline", "middle")
			caption.setAttribute("text-anchor", "middle")
            caption.setAttribute('x', '50%')
            caption.setAttribute('y', '60%')
            caption.style.fontSize = "13px"
            caption.textContent = ""

            svg.appendChild(polygon)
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
          
                let m = bundle.getParameter("mirror")
                let str = bundle.getParameter("strWidth")
                
                svg.setAttribute('width', w)
                svg.setAttribute('height', h) 
                svg.setAttribute('viewBox', `0 0 ${w} ${h}`) 
                //polygon.setAttribute('points', `${str}, ${(h-str)} ${w/2}, ${str} ${(w-str)}, ${h-str}`)
                _rebuild(w, h, str, m)
            }

            function _rebuild(w, h, str, m) {
                if (!m) polygon.setAttribute('points', `${str}, ${(h-str)} ${w/2}, ${str} ${(w-str)}, ${h-str}`)
                else polygon.setAttribute('points', `${str}, ${str} ${w/2}, ${h-str} ${(w-str)}, ${str}`)
            }
        
            el.onresize = handleResizeElement
        
            el.configure = function(options) {
                let bgColor = bundle.getParameter("bgColor")
                let strColor = bundle.getParameter("strColor")
                let txtCaption = bundle.getParameter("caption")
                let textSize = bundle.getParameter("textSize")
                let textColor = bundle.getParameter("textColor")
                let strWidth = bundle.getParameter("strWidth")
                let m = bundle.getParameter("mirror")
          
                polygon.setAttribute('fill', bgColor)
                polygon.setAttribute('stroke', strColor)
                polygon.setAttribute('stroke-width', strWidth)
                
                caption.style.fontSize = textSize + 'px'  
                caption.setAttribute('fill', textColor)
                caption.textContent = txtCaption
                if (!m) caption.setAttribute('y', '60%')
                else caption.setAttribute('y', '40%')

                _rebuild(bundle.frame.width, bundle.frame.height, strWidth, m)
            }
            return el
        }
    }
    configure(){
        super.configure()
	    let bundle = this
		if (bundle.element)  bundle.element.configure()
	}
}