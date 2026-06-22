import UIView from "UIKit/View"
import VPoint from "../../model/VPoint.js"
import VFrame from "../../model/VFrame.js"
import AllocationType from "../../model/AllocationType.js"

import '../main.scss'
import './allocation.scss'

export default class UIChartAllocationView extends UIView {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(0, 0, 0, 0)
    bundle._begin = new VPoint(0, 0)
    bundle._type = AllocationType.COVER
    bundle.element = createElement()
    
    function createElement() {
      let element = document.createElement("div")
      element.classList.add("editor--allocation-area")
      element.classList.add("secant")

      element.setType = _type => {
        if (_type == AllocationType.COVER) {
          element.classList.remove("secant")
          element.classList.add("cover")
        } else if (_type == AllocationType.SECANT) {
          element.classList.remove("cover")
          element.classList.add("secant")
        }
      }

      element.draw = _frame => {
        element.style.left = _frame.x + 'px'
        element.style.top = _frame.y + 'px'
        element.style.width = _frame.width + 'px'   
        element.style.height = _frame.height + 'px'    
      }

      return element
    }
  }
  get type() {
    return this._type
  }
  set type(val) {
    this._type = val
    this.element.setType(this._type)
  }
  get frame() {
    let bundle = this
      return bundle._frame 
  }
  get rect() {
    let rect =  this.element.getBoundingClientRect()
    return new VFrame(rect.left, rect.top, rect.width, rect.height)
  }
  set frame(value) { //VFrame
    let bundle=this
    if (value instanceof VFrame) {
      bundle._frame = value
      bundle.element.draw(bundle._frame)
    }
  }
  begin(point) { //VPoint
    if (!(point instanceof VPoint)) throw new Error('Invalid type of \'point\' parameter') 
    let bundle = this
    bundle._begin = point

    let _frame = new VFrame(0, 0, 0, 0)
    _frame.point = bundle._begin
    bundle.frame = _frame
  }
  end(point) {
    if (!(point instanceof VPoint)) throw new Error('Invalid type of \'point\' parameter') 
    let bundle = this
    let _frame = VFrame.from(bundle.frame)
    
    _frame.width = Math.abs(point.x - bundle._begin.x)
    if (point.x < bundle._begin.x) {
      _frame.x = bundle._begin.x - _frame.width
      bundle.type = AllocationType.SECANT
    } else {
      _frame.x = bundle._begin.x
      bundle.type = AllocationType.COVER
    } 
    
    _frame.height = Math.abs(point.y - bundle._begin.y)
    if (point.y < bundle._begin.y) {
      _frame.y = bundle._begin.y - _frame.height
    } else {
      _frame.y = bundle._begin.y
    }
    
    bundle.frame = _frame
  }
  remove() {
    if (this.element instanceof HTMLElement) this.element.remove()
  }
  show() {
    let bundle = this
    if (!bundle.isVisible) bundle.element.classList.add('__visible')
  }
  hide(){
    let bundle = this
    if (bundle.isVisible) bundle.element.classList.remove('__visible')
  }
  get isVisible() {
    let bundle = this
    return bundle.element.classList.contains("__visible")
  }
}