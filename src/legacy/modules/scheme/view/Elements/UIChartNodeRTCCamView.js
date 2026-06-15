import UIChartNode from "./UIChartNode.js"
import UIRTCCamView from "UIKit/RTCCamView/UIRTCCamView.js"
import VFrame from '../../model/VFrame.js'
import './camera.scss'

export default class UIChartNodeRTCCamView extends UIChartNode {
  constructor(text) {
    super()
    let bundle = this
    bundle.type = "RTCCamera"
    bundle._parameters = Object.assign(bundle._parameters, {
      "parameter": {caption: "Parmeter", type: "string", value: "Voltage A"},
      "symbol": {caption: "Symbol", type: "string", value: "Ua"},
      "unit": {caption: "Unit", type: "string", value: "V"},
      "value": {caption: "Value", type: "string", value: "0.0"},
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const tile = new UIRTCCamView({ caption: text });
      el.appendChild(tile.element)


      el.configure = function (config) {
        //tile.configure(config) //no function
      }
      return el
    }
  }
  configure() {
    let bundle = this
    if (bundle.element) {
      bundle.element.configure({
        //parameterName: bundle.getParameter("parameter"),
        //parameterSymbol: bundle.getParameter("symbol"),
        //parameterUnit: bundle.getParameter("unit"),
        //parameterValue: bundle.getParameter("value")
      })
    }
  }
}