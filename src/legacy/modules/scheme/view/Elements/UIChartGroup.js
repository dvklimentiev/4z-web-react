import UIChartNode from './UIChartNode.js'
import UIText from 'UIKit/Text'
import VFrame from '../../model/VFrame.js'
import './group.scss'

export default class UIChartGroup extends UIChartNode {
  constructor(frame) {
    super()
    let bundle = this

    bundle._frame = frame instanceof VFrame ? frame: new VFrame(null, null, 100, 30)
    bundle._innerFrame = null
    bundle.type = "Group"
    
    bundle._parameters = Object.assign(bundle._parameters, {
      "caption":    {caption: {ru: "Заголовок",  en: "Caption"}, type: "string", value: "Group", export: true },
      "isCaption":  {caption: {en: "Caption On", ru: "Включить заголовок"}, type: "boolean", value: null, export: true},
      "textSize":   {caption: {ru: "Шрифт", en: "Font"},          type: "int",      value: 13,  min: 6, max: 32,  export: false},
      "textColor":  {caption: {ru: "Цвет", en: "Color"},          type: "string",   value: "#0985ff",   export: false},
      "bgColor":    {caption: {ru: "Фон",  en: "Background"},    type: "string",   value: "transparent",   export: false},
      "strColor":   {caption: {ru: "Граница", en: "Stroke"},      type: "string",  value: "#000000",   export: false},
      "strWidth":   {caption: {ru: "Толщина", en: "Width"},       type: "int",      value: 0,          export: false},
    })

    bundle.element = updateElement(bundle.element)
    
    function updateElement(el) {
      let holder = el.getHolder()
      holder.classList.add("group--holder")
      let caption = document.createElement("div")
      caption.classList.add("group--caption")
      el.appendChild(caption)

      el.configure = function(options) {
        let isCaption = bundle.getParameter("isCaption")
        let bgColor = bundle.getParameter("bgColor")
        let strColor = bundle.getParameter("strColor")
        let txtCaption = bundle.getParameter("caption")
        let textSize = bundle.getParameter("textSize")
        let textColor = bundle.getParameter("textColor")
        let strWidth = bundle.getParameter("strWidth")
        
        holder.style.backgroundColor = bgColor
        holder.style.borderColor = strColor 
        holder.style.borderWidth = strWidth + 'px'
        holder.style.borderStyle = 'solid' 

        if (isCaption) {
          caption.style.display = 'block'
          caption.style.backgroundColor = strColor
          caption.style.color = textColor
          caption.style.fontSize = textSize + 'px'
          caption.style.marginTop = '-' + (10 + textSize) + 'px'
          caption.innerHTML = txtCaption
        } else {
          caption.style.display = 'none'
        }
        
        // let _frame = bundle.frame
        // _frame.x = _frame.x - strWidth
        // _frame.y = _frame.y - strWidth
        // _frame.width = _frame.width + strWidth
        // _frame.height = _frame.height + strWidth

        // bundle.frame = _frame

      }
      return el
    }
  }
  configure() {
    super.configure()
	  let bundle = this
		if (bundle.element)  bundle.element.configure()
  }
  move(dX, dY, scale) {
    super.move(dX, dY, scale)
  }
  resize(dX, dY, direction, acpect, scale) {
    super.resize(dX, dY, direction, acpect, scale)
    let bound = this
    bound.childNodes.forEach((node)=>{
      node.resize(dX, dY, direction, acpect, scale)
    })
  }
  addNode(val, params, frame) {
    let bundle = this
    if (val instanceof UIChartNode) {

      if (params instanceof Object) val.parameters = params
      if(!frame) val.shift(bundle.frame)
      else {
        val.frame = VFrame.from(frame)
      }  
      
      bundle.childNodes.push(val)
      bundle.element.append(val.element) 
    } else if (val instanceof Array) {
      val.forEach(it => bundle.addNode(it))
    }
  }
}