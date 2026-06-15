import UIChartNode from "./UIChartNode.js"
import UIText from 'UIKit/Text'
import VEventType from "../../model/VEventType.js"
import VEvent from "../../model/VEvent.js"
import VFrame from '../../model/VFrame.js'

export default class UIChartNodeTextEdit extends UIChartNode {
  constructor(name) {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 120, 25)
    bundle.type = "TextEdit"
    bundle._parameters = Object.assign(bundle._parameters, {
      "text": { caption: {ru: "Текст", en: "Text"}, type: "string", value: "Text", export: true }
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const node = UIText.editText({ name: name })
      el.appendChild(node)
      node.addEventListener("change", e => {
        let data = Object()
        data[bundle.target.name] = node.getText()
        bundle.emit("event", new VEvent(bundle.target, VEventType.NODE_CHANGE, data))
      })
      return el
    }
  }
  configure() {
    super.configure()
    let bundle = this
    if (bundle.element) {
      let editText = bundle.element.querySelector("input")
      if (editText instanceof HTMLInputElement) editText.value = bundle.getParameter("text")
    }
  }
} 