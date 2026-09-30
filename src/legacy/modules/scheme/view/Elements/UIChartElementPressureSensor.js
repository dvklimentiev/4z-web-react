import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'

export default class UIChartElementPressureSensor extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 60, 60)
    bundle.type = "PressureSensor"
    bundle._parameters = Object.assign(bundle._parameters, {
      "withValve":       { caption: { ru: "С отсечным краном", en: "With shut-off valve" }, type: "boolean", value: false, export: false },
      "connectionPoint": { caption: { ru: "Точка подключения",  en: "Connection point" },   type: "string",  value: "bottom", export: false },
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '60')
      svg.setAttribute('height', '60')
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '0 0 60 60')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      el.it = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      el.it.setAttribute('x', '0')
      el.it.setAttribute('y', '0')

      svg.appendChild(el.it)

      el.append(svg)
      el.classList.add("element-holder")
      el.style.width = 60 + 'px'
      el.style.height = 60 + 'px'

      return el
    }
  }

  configure() {
    super.configure()
    let bundle = this
    let withValve = bundle.getParameter("withValve")
    let connectionPoint = bundle.getParameter("connectionPoint")

    let id = "boiler-pressure-sensor-" +
             (withValve ? "valve" : "novalve") + "-" +
             (connectionPoint === "right" ? "right" : "bottom")

    if (bundle.element && bundle.element.it) {
      bundle.element.it.setAttribute('href', '#' + id)
    }
  }
}