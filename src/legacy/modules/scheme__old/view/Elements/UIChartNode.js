import UIView from "UIKit/View"
import VFrame from '../../model/VFrame.js'
import VTarget from '../../model/VTarget.js'
import { v4 as UUID } from 'uuid'


export default  class UIChartNode extends UIView {
  constructor() {
      super()
      
      let bundle = this
      bundle._frame = new VFrame(0, 0, 100, 100)
      bundle.type = "Holder"
      bundle.onclick = null
      
      //Manifest
      bundle._parameters = {
        "id": {caption: {en: "ID", ru: "ID"}, type: "string", value: "", export: false},
        "name": {caption: {en: "Name", ru: "Имя"}, type: "string", value: "", export: false},
        "elevation": {caption: {en: "Elevation", ru: "Подъем"}, type: "int", value: 9, min: 1, max: 99, export: false},
      }
      bundle._invocations = {}

      bundle.element = createElement()
      
      function createElement() {
          let element = document.createElement("div")
          element.classList.add("chart-node-holder")
          element.onresize = (e)=>{ /**... */}

          element.anchors = []

          const _arr = ["top-left", "top-center", "top-right", "right-center", "bottom-right", "bottom-center","bottom-left", "left-center"]
          _arr.forEach(it=>{
              element.anchors.push(element.appendChild(createEdgeAnchor(it)))
          })

          element.addEventListener("click", e => {
            //console.log(bundle.target)  
          })
          element.resize  = () => {
            bundle.element.style.left = bundle._frame.x + 'px'
            bundle.element.style.top = bundle._frame.y + 'px'
            bundle.element.style.width = bundle._frame.width + 'px'   
            bundle.element.style.height = bundle._frame.height + 'px'
            if (typeof bundle.element.onresize == "function" && !(bundle._frame.width==0 && bundle._frame.height==0)) bundle.element.onresize(bundle._frame)
          }
          element.onresize = null 
          
          return element
      }
      function createEdgeAnchor(style){
          let anchor = document.createElement("div")
          anchor.classList.add("holder-anchor")
          anchor.classList.add("_position--" + style)
          return anchor
      }

      bundle.element.addEventListener("click", e => {
        bundle.emit("select", bundle)
      })

      bundle.id = UUID()
  }
  get target() {
    return new VTarget(this.id, this.name, this.type)
  }
  get frame() {
    let bundle = this
    return bundle._frame
  }
  set frame(value) { //VFrame
    let bundle = this
    if (value instanceof VFrame) {
      bundle._frame = value
      bundle.element.resize()
    }
  }
  get rect() {
    let bundle = this
    let box = bundle.element.getBoundingClientRect()
    let y = bundle.element.offsetTop
    let x = bundle.element.offsetLeft
    return new VFrame(x,y, box.with/bundle.scale, box.height/bundle.scale)
  }
  setParameter(name, value) {
    let bundle = this
    bundle._setParameter(name,value)
    bundle.configure()
  }
  _setParameter(name, value) {
    let bundle = this
    if (name in bundle._parameters) {
      let _parameter = bundle._parameters[name]  
      let _val = null
      switch(_parameter.type) {
          case "boolean":
            _val = Boolean(value)
          break
          case "int":
            _val = !isNaN(parseInt(value)) ? parseInt(value) : 0
            if (("max" in _parameter && _val > _parameter.max) || ("min" in _parameter && _val < _parameter.min)) throw Error(`Range Error: [${name}] value: [${value}]`)
          break
          case "float": 
            _val = !isNaN(parseFloat(value)) ? parseFloat(value) : 0
            if (("max" in _parameter && _val > _parameter.max) || ("min" in _parameter && _val < _parameter.min)) throw Error(`Range Error: [${name}] value: [${value}]`)
          break
          case "string": 
          default: 
            _val = value
          break
        }
        _parameter.value = _val
    } else throw Error(`Not contain parameter: [${name}] value: [${value}]`)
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
    } else throw Error("Not contain parameter")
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
  get elevation() {
    try {
      return this.getParameter("elevation")
    } catch (e) {
      return null
    }
  }
  set elevation(value) {
    try {
      this.setParameter("elevation", value)
    } catch (e) {
      return
    }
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
    let bundle = this
    bundle.emit("select", bundle)
  }
  static copy(item) {
    if (item instanceof UIChartNode) {
      let node = new item.constructor(item.type)
      node.parameters = Object.fromEntries(Object.entries(item.parameters).filter(it=>!["id", "name"].includes(it[0])))
      return node 
    }
  }
}