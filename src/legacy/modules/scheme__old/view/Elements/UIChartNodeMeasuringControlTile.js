import UIChartNode from "./UIChartNode.js"
import UIMeasuringControlTileItem from "UIKit/MeasuringControlTile"
import VFrame from '../../model/VFrame.js'

export default class UIChartNodeMeasuringControlTile extends UIChartNode {
  constructor(text) {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 180, 125)
    bundle.type = "ControllTile"
    bundle._parameters = Object.assign(bundle._parameters, {
      "caption": { caption: "Caption", type: "string", value: "Caption", export: false },
      "parameter": { caption: "Parmeter", type: "string", value: "Pr", export: false },
      "value": { caption: "Value", type: "string", value: "0", export: true }
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const tile = new UIMeasuringControlTileItem({ caption: text })
      el.appendChild(tile.element)


      el.configure = function (config) {
        tile.configure(config)
      }
      return el
    }
  }
  configure() {
    super.configure()
    let bundle = this
    if (bundle.element) {
      bundle.element.configure({
        parameterName: bundle.getParameter("parameter"),
        parameterCaption: bundle.getParameter("caption"),
        parameterValue: bundle.getParameter("value")
      })
    }
  }
} 