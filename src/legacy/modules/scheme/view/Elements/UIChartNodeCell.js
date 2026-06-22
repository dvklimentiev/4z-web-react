import UIPopupMenu from 'UIKit/PopupMenu'
import UIChartNode from "./UIChartNode.js"
import VInvoice from '../../model/VInvoice.js'
import VFrame from '../../model/VFrame.js'
import InvoiceType from '../../model/InvoiceType.js'

import './index.css'

export default class UIChartNodeCell extends UIChartNode {
  static InvoiceType = class NodeInvoiceType extends InvoiceType {
    static NODE_ROLL_ON     = 'NODE_ROLL_ON'
    static NODE_ROLL_OFF    = 'NODE_ROLL_OFF'
    static NODE_SWITCH_ON   = 'NODE_SWITCH_ON'
    static NODE_SWITCH_OFF  = 'NODE_SWITCH_OFF'
    static NODE_BLADE_IN    = 'NODE_BLADE_IN'
    static NODE_BLADE_OUT   = 'NODE_BLADE_OUT'
  }
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(0, 0, 100, 250)

    bundle.type = "NodeCell"
    
    bundle._parameters = Object.assign(bundle._parameters, {
      "roll": {caption: {en: "Roll", ru: "Тележка"}, type: "boolean", value: null, export: true},
      "switch": {caption: {en: "Switch", ru: "Выключатель"}, type: "boolean", value: null, export: true},
      "blade": {caption: {en: "Blade", ru: "Заземление"}, type: "boolean", value: null, export: true},
    })

    bundle._invocations = Object.assign(bundle._invocations, {
      "rollOn":     {type: UIChartNodeCell.InvoiceType.NODE_ROLL_ON},
      "rollOff":    {type: UIChartNodeCell.InvoiceType.NODE_ROLL_OFF},
      "switchOn":   {type: UIChartNodeCell.InvoiceType.NODE_SWITCH_ON},
      "switchOff":  {type: UIChartNodeCell.InvoiceType.NODE_SWITCH_OFF},
      "bladeIn":    {type: UIChartNodeCell.InvoiceType.NODE_BLADE_IN},
      "bladeOut":   {type: UIChartNodeCell.InvoiceType.NODE_BLADE_OUT},
    })

    bundle.element = updateElement(bundle.element)
    let items = {	
      0: {index: 1,	type: "item",	name: "switchOn",	caption: {"ru": "Вакуумный выключатель: Вкл", "en": "Switch: On"},	enabled: true},
      1: {index: 2,	type: "item",	name: "switchOff",	caption: {"ru": "Вакуумный выключатель: Выкл", "en": "Switch: Off"},	enabled: true},
      2: {index: -1,	type: "selector"},
			3: {index: 3,	type: "item", 	name: "rollOn",	caption: {"ru": "Тележка: Рабочее положение", "en": "Roll: On"},	enabled: true},
			4: {index: 4,	type: "item", 	name: "rollOf",	caption: {"ru": "Тележка: Контрольное положение", "en": "Roll: Off"},	enabled: true},            
      5: {index: -1,	type: "selector"},
			6: {index: 5,	type: "item",	name: "bladeIn",	caption: {"ru": "Ножи: Вкл", "en": "Blade: IN"},	enabled: true},
			7: {index: 6,	type: "item",	name: "bladeOut",	caption: {"ru": "Ножи: Выкл", "en": "Blade: OUT"},	enabled: true},
		}	
    bundle.popupmenu = (new UIPopupMenu()).create(items)
    bundle.popupmenu.on("select" , function(e){
      switch (e.index) {
        case 1:
          bundle.setParameter("switch", true)
          bundle.emit("event", new VInvoice(bundle.target, UIChartNodeCell.InvoiceType.NODE_SWITCH_ON, 1))
        break
        case 2 :
          bundle.setParameter("switch", false)
          bundle.emit("event", new VInvoice(bundle.target, UIChartNodeCell.InvoiceType.NODE_SWITCH_OFF, 1))
        break
        case 3:
          bundle.setParameter("roll", true)
          bundle.emit("event", new VInvoice(bundle.target, UIChartNodeCell.InvoiceType.NODE_ROLL_ON, 1))
        break
        case 4:
          bundle.setParameter("roll", false)
          bundle.emit("event", new VInvoice(bundle.target, UIChartNodeCell.InvoiceType.NODE_ROLL_OFF, 1))
        break
        case 5:
          bundle.setParameter("blade", true)
          bundle.emit("event", new VInvoice(bundle.target, UIChartNodeCell.InvoiceType.NODE_BLADE_IN, 1))
        break
        case 6:
          bundle.setParameter("blade", false)
          bundle.emit("event", new VInvoice(bundle.target, UIChartNodeCell.InvoiceType.NODE_BLADE_OUT, 1))
        break
      }
                
      bundle.configure()
    })
     
    //bundle.element.addEventListener("contextmenu", function (e) {
      //e.preventDefault()
      //bundle.popupmenu.show(e)
    //})

    function updateElement(el) {

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '100')
      svg.setAttribute('height', '250')
      svg.setAttribute('viewBox', '0 0 100 250')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.setAttribute('version', '1.1')

      const equipment = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      equipment.setAttribute('href', '#cell-equipment')
      svg.appendChild(equipment)

      const vBreaker = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      vBreaker.setAttribute('href', '#vacuum-breaker')
      vBreaker.setAttribute('x', '50')
      el.vBreaker = svg.appendChild(vBreaker)

      const vVacuum = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      vVacuum.setAttribute('href', '#vacuum-camera-unreliable')
      vVacuum.setAttribute('x', '20')
      vVacuum.setAttribute('y', '37')
      el.vVacuum = svg.appendChild(vVacuum)

      const vBlades = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      vBlades.setAttribute('href', '#ground-blades-unreliable')
      vBlades.setAttribute('x', '15')
      vBlades.setAttribute('y', '150')
      el.vBlades = svg.appendChild(vBlades)

      const vResistor = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      vResistor.setAttribute('href', '#ground-resistor')
      vResistor.setAttribute('x', '85')
      vResistor.setAttribute('y', '150')
      svg.appendChild(vResistor)

      el.append(svg)
      el.classList.add("equipment-holder")
      el.style.width = 100 + 'px'
      el.style.height = 250 + 'px'
      return el
    }
  }

  roll(s) {
    let bundle = this
    if (s) {
      bundle.element.vVacuum.setAttribute('x', '50')
    } else {
      bundle.element.vVacuum.setAttribute('x', '20')
    }
  }

  switchV(s) {
    let bundle = this
    if (s) {
      bundle.element.vVacuum.setAttribute('href', '#vacuum-camera-open')
    } else {
      bundle.element.vVacuum.setAttribute('href', '#vacuum-camera-close')
    }
  }

  switchB(s) {
    let bundle = this
    if (s) {
      bundle.element.vBlades.setAttribute('href', '#ground-blades-close')
    } else {
      bundle.element.vBlades.setAttribute('href', '#ground-blades-open')
    }
  }

  configure() {
    super.configure()
    let bundle = this

    bundle.roll(bundle.getParameter("roll"))
    bundle.switchV(bundle.getParameter("switch"))
    bundle.switchB(bundle.getParameter("blade"))  
  }
}