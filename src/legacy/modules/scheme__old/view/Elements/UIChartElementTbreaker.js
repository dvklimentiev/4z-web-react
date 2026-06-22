import UIChartNode from "./UIChartNode.js"
import VFrame from "../../model/VFrame.js"

export default class UIChartElementTbreaker extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 60, 170)
    bundle.type = "Tbreaker"
    bundle._parameters = Object.assign(bundle._parameters, {
      switchWb: {
        caption: "Work Breaker Off",
        type: "boolean",
        value: null,
        export: true,
      },
      switchR: {
        caption: "Repair",
        type: "boolean",
        value: null,
        export: true,
      },
      switchC: {
        caption: "Control",
        type: "boolean",
        value: null,
        export: true,
      },
    })
    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
      svg.setAttribute("width", "60")
      svg.setAttribute("height", "170")
      svg.setAttribute("viewBox", "0 0 60 170")
      svg.setAttribute("preserveAspectRatio", "none")
      svg.setAttribute("version", "1.1")

      const equipment = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "use"
      )
      equipment.setAttribute("href", "#trolley-equipment")
      svg.appendChild(equipment)

      const Wb = document.createElementNS("http://www.w3.org/2000/svg", "use")
      Wb.setAttribute("href", "#trolley")
      el.Wb = svg.appendChild(Wb)

      const Repair = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "use"
      )
      Repair.setAttribute("href", "#trolley")
      el.Repair = svg.appendChild(Repair)

      const Control = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "use"
      )
      Control.setAttribute("href", "#trolley")
      el.Control = svg.appendChild(Control)

      el.appendChild(svg)
      el.classList.add("equipment-holder")
      el.style.width = 60 + "px"
      el.style.height = 170 + "px"
      return el
    }
  }

  switchWb(s) {
    let bundle = this
    if (s) {
      bundle.element.Wb.setAttribute("href", "#trolley-br-off")
    } else {
      bundle.element.Wb.setAttribute("href", "#trolley-br-on")
    }
  }

  switchR(s) {
    let bundle = this
    if (s) {
      bundle.element.Repair.setAttribute("href", "#trolley-repair")
    } else {
      bundle.element.Repair.setAttribute("href", "#trolley")
    }
  }

  switchC(s) {
    let bundle = this
    if (s) {
      bundle.element.Control.setAttribute("href", "#trolley-control")
    } else {
      bundle.element.Control.setAttribute("href", "#trolley")
    }
  }
  configure() {
    super.configure()
    let bundle = this
    bundle.switchWb(bundle.getParameter("switchWb")),
      bundle.switchR(bundle.getParameter("switchR")),
      bundle.switchC(bundle.getParameter("switchC"))
  }
}
