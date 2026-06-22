import UIView from "UIKit/View"
import VFrame from '../../model/VFrame.js'
import VTarget from '../../model/VTarget.js'
import VResizeDirection from "../../model/VResizeDirection.js"
import UIChartEdgeAnchorView from "./UIChartEdgeAnchorView.js"

import { v4 as UUID } from 'uuid'
import './node.scss'

export default  class UIChartNode extends UIView {
  static copy(context, node) {
    if (node instanceof UIChartNode) {
      let copyOfNode = new node.constructor(node.type)
      copyOfNode.parameters = Object.fromEntries(Object.entries(node.parameters).filter(it=>!["id", "name"].includes(it[0])))
      copyOfNode.frame = VFrame.from(node.frame)
      
      if(node.childNodes instanceof Array && node.childNodes.length) { 
        node.childNodes.forEach(it => {
            let child =  UIChartNode.copy(context, it)
            child.name = context.generateUniqueNameOfNode(child.type)
            copyOfNode.addNode(child, null, child.frame)
        },[])
      }    
      return copyOfNode 
    }
  }
  constructor() {
      super()
      
      let bundle = this
      bundle._frame = new VFrame(0, 0, 100, 100)
      bundle.type = "Holder"
      bundle.onclick = null
      bundle.anchors = []
      bundle.childNodes = []
      
      //Manifest
      bundle._parameters = {
        "id": {caption: {en: "ID", ru: "ID"}, type: "string", value: "", export: false},
        "name": {caption: {en: "Name", ru: "Имя"}, type: "string", value: "", export: false},
        "elevation": {caption: {en: "Elevation", ru: "Подъем"}, type: "int", value: 9, min: 1, max: 99, export: false},
      }
      bundle._invocations = {}
      
      bundle._setParameter("id", UUID())
      bundle.draw()
  }
  get target() {
    return new VTarget(this.id, this.name, this.type)
  }
  get frame() {
    let bundle = this
    return bundle._frame 
  }
  set frame(value) { //VFrame
    let bundle=this
    if (value instanceof VFrame) {
      bundle._frame = value
      if (typeof bundle.element.onresize == "function") 
        bundle.element.onresize(bundle._frame)
    }
  }
  get rect() {
    return this.element.getBoundingClientRect()
  }
  draw(){
    let bundle = this
    bundle.element = createElement()
    
    function createElement() {
        let element = document.createElement("div")
        element.classList.add("chart-node")
        
        let holder = document.createElement("div")
        holder.classList.add("chart-node--holder")
 
        const _arr = [
          VResizeDirection.DIRECTION_LEFT_TOP, 
          VResizeDirection.DIRECTION_TOP, 
          VResizeDirection.DIRECTION_RIGHT_TOP, 
          VResizeDirection.DIRECTION_RIGHT, 
          VResizeDirection.DIRECTION_RIGHT_BOTTOM, 
          VResizeDirection.DIRECTION_BOTTOM, 
          VResizeDirection.DIRECTION_LEFT_BOTTOM, 
          VResizeDirection.DIRECTION_LEFT, 
          VResizeDirection.DIRECTION_RIGHT_BOTTOM
        ]

        _arr.forEach(it=>{
          let _anchor = new UIChartEdgeAnchorView(it)
          bundle.anchors.push(_anchor)
          element.appendChild(_anchor.element)
        })

        element.appendChild(holder)

        element.append = (el) => {
          if (el instanceof Element) {
            holder.appendChild(el)
          }
        }
        element.getHolder = () => {
          return holder
        }

        function handleResizeElement(e){
          bundle.element.style.left = e.x + 'px'
          bundle.element.style.top = e.y + 'px'
          bundle.element.style.width = e.width + 'px'   
          bundle.element.style.height = e.height + 'px'      
        }

        element.onresize = handleResizeElement

        return element
    }
    
    bundle.element.addEventListener("click", event => {
      bundle.emit("click", event)
    })
    bundle.element.addEventListener("mousedown", event => {
      bundle.emit("mousedown", event)
    })
    bundle.element.addEventListener("mouseup", event => {
      bundle.emit("mouseup", event)
    })
    bundle.element.addEventListener("mousemove", event => {
      bundle.emit("mousemove", event)
    })

    bundle._frame = new VFrame(0,0,100,100)
    
  }
  setParameter(name, value) {
    let bundle = this
    bundle._setParameter(name,value)
    bundle.configure()
  }
  _setParameter(name, value) {
    let bundle = this
    console.log('_set-->', name,  value)
      
    if (name in bundle._parameters) {
      let _parameter = bundle._parameters[name]  
      let _val = null
      switch(_parameter.type) {
          case "boolean":
            _val = Boolean(value)
          break
          case "int":
            _val = !isNaN(parseInt(value)) ? parseInt(value) : 0
            if (("max" in _parameter && _val > _parameter.max) || ("min" in _parameter && _val < _parameter.min)) throw new Error(`Range Error: [${name}] value: [${value}]`)
          break
          case "float": 
            _val = !isNaN(parseFloat(value)) ? parseFloat(value) : 0
            if (("max" in _parameter && _val > _parameter.max) || ("min" in _parameter && _val < _parameter.min)) throw new Error(`Range Error: [${name}] value: [${value}]`)
          break
          case "string": 
          default: 
            _val = value
          break
        }
        _parameter.value = _val
    } else throw new Error(`Not contain parameter: [${name}] value: [${value}]`)
  }
  hasParameter(name) {
    let bundle = this
    return name in bundle._parameters 
  } 
  getParameter(name) {
    let bundle = this
    if (name in bundle._parameters) {
      let type = bundle._parameters[name].type
      switch(type) {
        case 'boolean':
          return Boolean(bundle._parameters[name].value)
        case 'int': 
          return parseInt(bundle._parameters[name].value)
        default:
          return bundle._parameters[name].value
      }
    } else throw new Error(`Not contain parameter '${name}'`)
  }
  get holderElement () {
    return this.element.getHolder()
  }
  get exports() {
    return Object.filter(this._parameters, it => it.hasOwnProperty("export") ? it.export : false)
  }
  get parameters() {
    return this._parameters
  }
  get invocations() {
    return this._invocations
  }
  set parameters(data) {
    let bundle = this
    if (data instanceof Object) {
      Object.keys(data).forEach((key,index)=>{
        bundle._setParameter(key, data[key].value) 
      })
      bundle.configure()
    }
  }
  get keys() {
    let bundle = this
    return Object.keys(bundle._parameters)
  }
  get name() {
    try {
      return this.getParameter("name")
    } catch (e) {
      return null
    }
  }
  set name(value) {
    try {
      this.setParameter("name", value)
    } catch (e) {
      return
    }
  }
  get elevation() { //int
    return this.hasParameter('elevation') ? this.getParameter("elevation") : 0
  }
  set elevation(value) { //int
    if (typeof value != 'number') throw new Error('Invalid \'value\' parameter. Expected Number')
    if (this.hasParameter('elevation')) this.setParameter("elevation", parseInt(value))
  }
  get id() {
    try {
      return this.getParameter("id")
    } catch (e) {
      return null
    }
  }
  set id(value) {
    try {
      this.setParameter("id", value)
    } catch (e) {
      return
    }
  }
  get model() {
    let bundle = this
    return {
      type: bundle.type,
      frame: VFrame.from(bundle.frame),
      parameters: structuredClone(bundle.parameters),
      nodes: bundle.childNodes.reduce((acc, it) => { acc.push(it.model); return acc }, [])
    }
  }
  up() {
    this.elevation++
  }
  down() {
    this.elevation--
  }
  highlight() {
    let bundle = this
    bundle.element.classList.add("select")
  }
  unhighlight() {
    let bundle = this
    bundle.element.classList.remove("select")
  }
  get isSelected() {
    let bundle = this
    return bundle.element.classList.contains("select")
  }
  focus() {
    let bundle = this
    bundle.element.classList.add("focus")
  }
  unfocus() {
    let bundle = this
    bundle.element.classList.remove("focus")
  }
  configure() {
    let bundle = this
    let elevation = bundle.getParameter("elevation") || 9
    if (bundle.element)  bundle.element.style.zIndex = elevation
  }
  select() {
    bundle.highlight()
  }
  unselect() {
    bundle.unhighlight()
  }
  move(dX, dY, scale) {
    let bundle = this
    if (!scale) scale = 1.0
    if (!(bundle.element instanceof HTMLElement)) throw new Error('Node HTML Element is undefined')

      let box = bundle.frame //bundle.element.getBoundingClientRect()
      let _frame = bundle.frame //new VFrame(x, y, cW, cH)
      //let cW = box.width
      //let cH = box.height
      //let y = bundle.element.offsetTop
      //let x = bundle.element.offsetLeft
      //let _frame = new VFrame(x, y, cW, cH)
  
      let cX = _frame.x * scale //bundle.element.offsetLeft * scale
      let cY = _frame.y * scale //bundle.element.offsetTop * scale
      _frame.x = (cX + dX) / scale //+ 'px'
      _frame.y = (cY + dY) / scale //+ 'px'

      bundle.frame = _frame
  }
  resize(dX, dY, direction, acpect, scale) {  //Изменеие размеров	
    let bundle = this
    if (!scale) scale = 1.0
    if (typeof acpect != "number") acpect = 0.0
    if (!(bundle.element instanceof HTMLElement)) throw new Error('Node HTML Element is undefined')
    
    let shiftX = 0
    let shiftY = 0
  
    switch (direction) {
      case VResizeDirection.DIRECTION_WITHOUT:
      break
      case VResizeDirection.DIRECTION_LEFT_TOP:
        bundle.move(dX, dY, scale)
        shiftX = -dX
        shiftY = -dY
      break
      case VResizeDirection.DIRECTION_TOP:
        bundle.move(0, dY, scale)
        shiftX = 0
        shiftY = -dY
      break
      case VResizeDirection.DIRECTION_RIGHT_TOP:
        bundle.move(0, dY, scale)
        shiftX = dX
        shiftY = -dY
      break
      case VResizeDirection.DIRECTION_RIGHT:
        shiftX = dX
        shiftY = 0
      break
      case VResizeDirection.DIRECTION_RIGHT_BOTTOM:
        shiftX = dX
        shiftY = dY
      break
      case VResizeDirection.DIRECTION_BOTTOM:
        shiftX = 0
        shiftY = dY
      break
      case VResizeDirection.DIRECTION_LEFT_BOTTOM:
        bundle.move(dX, 0, scale)
        shiftX = -dX
        shiftY = dY
      break
      case VResizeDirection.DIRECTION_LEFT:
        bundle.move(dX, 0, scale)
        shiftX = -dX
        shiftY = 0
      break
      default:
        shiftX = 0
        shiftY = 0
      break
    }
  
    let box = bundle.element.getBoundingClientRect()
    
    let cW = box.width
    let cH = box.height
    let y = bundle.element.offsetTop
    let x = bundle.element.offsetLeft
    let _frame = new VFrame(x, y, cW, cH)

    if (acpect != 0) {
      if (shiftX) {
        _frame.width = (cW + shiftX) / scale
        _frame.height = Math.round(cW / acpect) / scale
      } else if (shiftY) {
        _frame.height = (cH + shiftY) / scale
        _frame.width = Math.round(cH * acpect) / scale
      }
    } else {
      _frame.width = (cW + shiftX) / scale
      _frame.height = (cH + shiftY) / scale
    }
    bundle.frame = _frame
  }
  shift(dX, dY){
    let bundle = this
    if (arguments[0] instanceof VFrame) {
      bundle.shift(arguments[0].x, arguments[0].y)
    } else {
      let _frame = VFrame.from(bundle.frame)
      _frame.x = _frame.x - dX
      _frame.y = _frame.y - dY
      bundle.frame = _frame
    } 
  }
  remove() {
    let bundle = this
    if (!(bundle.element instanceof HTMLElement)) throw new Error('Node HTML Element is undefined')
    bundle.element.remove()  
  }
}