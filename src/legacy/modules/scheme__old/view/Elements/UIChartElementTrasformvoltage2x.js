import UIChartNode from './UIChartNode.js'
import VFrame from '../../model/VFrame.js'

export default class UIChartElementTrasformvoltage2x extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 40, 88)
    bundle.type = "Trasformvoltage2x"

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '40')
      svg.setAttribute('height', '88')
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '0 0 40 88')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      const elemment = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      elemment.setAttribute('href', '#transform-voltage-2x')
      elemment.setAttribute('x', '0')
      elemment.setAttribute('y', '0')

      svg.appendChild(elemment)

      el.appendChild(svg)
      el.classList.add("element-holder")
      el.style.width = 40 + 'px'
      el.style.height = 88 + 'px'

      return el
    }
  }

}