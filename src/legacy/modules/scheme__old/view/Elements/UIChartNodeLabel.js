import UIChartNode from './UIChartNode.js'
import UIText from 'UIKit/Text'
import VFrame from '../../model/VFrame.js'
import './label.scss'

export default class UIChartNodeLabel extends UIChartNode {
  constructor(text) {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 100, 30)

    bundle.type = "Label"
    bundle._parameters = Object.assign(bundle._parameters, {
      "caption":    {caption: {ru: "Заголовок",  en: "Caption"},   type: "string", value: "Label", export: true },
      "bgColor":    {caption: {ru: "Фон",  en: "Background"},     type: "string",   value: "#ffffff",   export: false},
      "textColor":  {caption: {ru: "Цвет", en: "Color"},          type: "string",   value: "#0985ff",   export: false},
      "textSize":   {caption: {ru: "Шрифт", en: "Font"},          type: "int",      value: 13,  min: 6, max: 32,  export: false},
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const label = UIText.Label({ caption: text })
      label.classList.add("chart-node-label--element")
      el.appendChild(label)
      return el
    }
  }
  configure() {
    super.configure()
    let bundle = this
    if (bundle.element) {
      let bgColor = bundle.getParameter("bgColor")
      let txtColor = bundle.getParameter("textColor")
      let txtSize = bundle.getParameter("textSize")
      
      let label = bundle.element.querySelector("label")
      if (label instanceof HTMLLabelElement) {
        label.innerText = bundle.getParameter("caption")
        if (bgColor.isColor) label.style.backgroundColor = bgColor
        if (txtColor.isColor) label.style.color = txtColor
        if (txtSize) label.style.fontSize = txtSize + 'px'
      }
    }
  }
}