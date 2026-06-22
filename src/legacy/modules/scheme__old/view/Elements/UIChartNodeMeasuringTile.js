import UIChartNode from "./UIChartNode.js"
import UIMeasuringTileItem from "UIKit/MeasuringTile"
import VFrame from '../../model/VFrame.js'

export default class UIChartNodeMeasuringTile extends UIChartNode {
  constructor(text) {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 180, 125)
    bundle.type = "MeasuringTile"
    bundle._parameters = Object.assign(bundle._parameters, {
      "parameter": { caption: {ru: "Параметр", en: "Parmeter"}, type: "string", value: "Voltage A", export: false },
      "symbol": { caption: {ru: "Символ", en: "Symbol"}, type: "string", value: "Ua", export: false },
      "unit": { caption: {ru: "Ед. изм.", en: "Unit"}, type: "string", value: "V", export: false },
      "value": { caption: {ru: "Значение", en: "Value"}, type: "string", value: "0.0", export: true }
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const tile = new UIMeasuringTileItem({ caption: text });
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
        parameterSymbol: bundle.getParameter("symbol"),
        parameterUnit: bundle.getParameter("unit"),
        parameterValue: bundle.getParameter("value")
      })
    }
  }
} 