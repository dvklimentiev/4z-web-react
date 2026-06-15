import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'


export default class UIChartElementArcreactors extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 40, 51)
    bundle.type = "Arcreactors"
    bundle._parameters = Object.assign(bundle._parameters, {
      "switch": {caption: {en: "Switch", ru: "Вкл."}, type: "boolean", value: null, export: true},
    })
    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '40')
      svg.setAttribute('height', '51')
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '0 0 40 51')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      el.it = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      el.it.setAttribute('x', '0')
      el.it.setAttribute('y', '0')

      svg.appendChild(el.it)

      el.appendChild(svg)
      el.classList.add("element-holder")
      el.style.width = 40 + 'px'
      el.style.height = 51 + 'px'

      return el
    }
    bundle.switch(true)
  }
  switch(s) {
    let bundle = this
    if (s) {
      bundle.element.it.setAttribute('href', '#arc-reactors-control')
    } else {
      bundle.element.it.setAttribute('href', '#arc-reactors')
    }
  }
  configure() {
    super.configure()
    let bundle = this
    bundle.switch(bundle.getParameter("switch"))
  }

}