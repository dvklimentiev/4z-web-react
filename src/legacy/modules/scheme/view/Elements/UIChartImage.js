import UIChartNode from './UIChartNode.js'
import VFrame from '../../model/VFrame.js'
import './image.scss'

export default class UIChartImage extends UIChartNode {
  constructor(frame) {
    super()
    let bundle = this

    bundle._frame = frame instanceof VFrame ? frame: new VFrame(null, null, 100, 30)
    bundle.type = "Image"
    //bundle.childNodes = []
    bundle._parameters = Object.assign(bundle._parameters, {
      "srcImage":   {caption: {ru: "Изображение",  en: "Image"},    type: "string",   value: "",         export: false},
      "bgColor":    {caption: {ru: "Фон",  en: "Background"},       type: "string",   value: "#ffffff",  export: false},
      "strColor":   {caption: {ru: "Граница", en: "Stroke"},        type: "string",   value: "#000000",  export: false},
      "strWidth":   {caption: {ru: "Толщина", en: "Width"},         type: "int",      value: 2,          export: false},
    })

    bundle.element = updateElement(bundle.element)
    
    function updateElement(el) {
      let holder = el.getHolder()
      let image = document.createElement("img")
      image.classList.add("node--image")
      holder.appendChild(image)

      el.configure = function(options) {
        let bgColor = bundle.getParameter("bgColor")
        let strColor = bundle.getParameter("strColor")
        let strWidth = bundle.getParameter("strWidth")
        let srcImage = bundle.getParameter("srcImage")

        holder.style.backgroundColor = bgColor
        holder.style.borderColor = strColor 
        holder.style.borderWidth = strWidth + 'px'
        holder.style.borderStyle = 'solid'   

        image.src = srcImage
      }
      return el
    }
  }
  configure() {
    super.configure()
	  let bundle = this
		if (bundle.element)  bundle.element.configure()
  }
}