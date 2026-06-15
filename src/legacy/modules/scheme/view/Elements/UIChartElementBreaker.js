import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'


export default class UIChartElementBreaker extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 30, 50)
    bundle.type = "Breaker"
    bundle._parameters = Object.assign(bundle._parameters, {
      "switch": { caption: "On/Off", type: "boolean", value: null, export: true },
    })
    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '30')
      svg.setAttribute('height', '50')
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '0 0 30 50')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      el.it = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      el.it.setAttribute('x', '0')
      el.it.setAttribute('y', '0')

      svg.appendChild(el.it)

      el.appendChild(svg)
      el.classList.add("element-holder")
      el.style.width = 30 + 'px'
      el.style.height = 50 + 'px'

      return el
    }
    bundle.switch(true)
  }
  switch(s) {
    let bundle = this
    if (s) {
      bundle.element.it.setAttribute('href', '#auto-breaker-on')
    } else {
      bundle.element.it.setAttribute('href', '#auto-breaker-off')
    }
  }
  configure() {
    super.configure()
    let bundle = this
    bundle.switch(bundle.getParameter("switch"))
  }
}