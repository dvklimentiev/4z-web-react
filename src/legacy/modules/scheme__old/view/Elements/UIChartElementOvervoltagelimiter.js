import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'

export default class UIChartElementOvervoltagelimiter extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 60, 60)
    
    bundle.type = "Overvoltagelimiter"

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '60')
      svg.setAttribute('height', '60')
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '0 0 60 60')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      const elemment = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      elemment.setAttribute('href', '#overvoltage-limiter')
      elemment.setAttribute('x', '0')
      elemment.setAttribute('y', '0')

      svg.appendChild(elemment)

      el.appendChild(svg)
      el.classList.add("element-holder")
      el.style.width = 60 + 'px'
      el.style.height = 60 + 'px'

      return el
    }
  }
}