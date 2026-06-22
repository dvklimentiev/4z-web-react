import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'

export default class UIChartElementTrasformvoltage3x extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 60, 80)
    bundle.type = "Trasformvoltage3x"

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '60')
      svg.setAttribute('height', '80')
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '0 0 60 80')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      const elemment = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      elemment.setAttribute('href', '#transform-voltage-3x')
      elemment.setAttribute('x', '0')
      elemment.setAttribute('y', '0')

      svg.appendChild(elemment)

      el.appendChild(svg)
      el.classList.add("element-holder")
      el.style.width = 60 + 'px'
      el.style.height = 80 + 'px'

      return el
    }
  }

}