import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'

export default class UIChartElementFlowMeter extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 30, 30)
    bundle.type = "FlowMeter"

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '30')
      svg.setAttribute('height', '30')
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '0 0 30 30')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      el.it = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      el.it.setAttribute('href', '#boiler-flow-meter')
      el.it.setAttribute('x', '0')
      el.it.setAttribute('y', '0')

      svg.appendChild(el.it)

      el.append(svg)
      el.classList.add("element-holder")
      el.style.width = 30 + 'px'
      el.style.height = 30 + 'px'

      return el
    }
  }
}