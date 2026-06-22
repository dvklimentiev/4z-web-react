import UIChartNode from "./UIChartNode.js"
import VFrame from '../../model/VFrame.js'

export default class UIChartElementPulloutbreaker extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 60, 119)
    bundle.type = "PulloutBreaker"
    bundle._parameters = Object.assign(bundle._parameters, {
      "switchR": { caption: "Repair", type: "boolean", value: null, export: true },
      "switchC": { caption: "Control", type: "boolean", value: null, export: true },
    })
    bundle.element = updateElement(bundle.element)

    function updateElement(el) {

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '60')
      svg.setAttribute('height', '119')
      svg.setAttribute('viewBox', '0 0 60 119')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      const equipment = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      equipment.setAttribute('href', '#pullout-t-equipment')
      svg.appendChild(equipment)

      const Repair = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      Repair.setAttribute('href', '#ptrolley')
      el.Repair = svg.appendChild(Repair)

      const Control = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      Control.setAttribute('href', '#ptrolley')
      el.Control = svg.appendChild(Control)

      el.appendChild(svg)
      el.classList.add("equipment-holder")
      el.style.width = 60 + 'px'
      el.style.height = 119 + 'px'
      return el
    }
  }

  switchR(s) {
    let bundle = this
    if (s) {
      bundle.element.Repair.setAttribute('href', '#pullout-t-repair')
    } else {
      bundle.element.Repair.setAttribute('href', '#ptrolley')
    }
  }

  switchC(s) {
    let bundle = this
    if (s) {
      bundle.element.Control.setAttribute('href', '#pullout-t-control')
    } else {
      bundle.element.Control.setAttribute('href', '#ptrolley')
    }
  }
  configure() {
    super.configure()
    let bundle = this
    bundle.switchR(bundle.getParameter("switchR")),
    bundle.switchC(bundle.getParameter("switchC"))
  }

}