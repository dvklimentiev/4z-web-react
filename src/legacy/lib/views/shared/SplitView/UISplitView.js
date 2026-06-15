
import UIView from "UIKit/View"
import './main.scss'

export default class UISplitView extends UIView {
    constructor() {
      super()

      this.element = new Element()
      this._sidebar = null
      this._detail = null
  
      function Element() {       
        let element = document.createElement('div')
        element.classList.add('split-view--component')
        let wrap = document.createElement('div')
        wrap.classList.add('wrap')
        element.appendChild(wrap)
  
        let leftSidebar = document.createElement('div')
        leftSidebar.classList.add('sidebar-left')
        let rightSidebar = document.createElement('div')
        rightSidebar.classList.add('sidebar-right')
  
        let selector = document.createElement('div')
        selector.classList.add('selector')
        let inner = document.createElement('div')
        inner.classList.add('inner')
        selector.appendChild(inner)
  
        wrap.appendChild(leftSidebar)
        wrap.appendChild(selector)
        wrap.appendChild(rightSidebar)
  
        selector.addEventListener('mousedown', (e) => {
          selector.classList.add('__active')
          wrap.addEventListener('mousemove', _handleSideBarResize)
          wrap.onselectstart = () => {
            return false
          }
        })
        wrap.onmouseleave =
          wrap.onmouseup =
          selector.onmouseup =
            function (e) {
              selector.classList.remove('__active')
              wrap.onselectstart = () => {
                return true
              }
              wrap.removeEventListener('mousemove', _handleSideBarResize)
            }
        function _handleSideBarResize(e) {
          let box = getCoords(wrap)
          let positionX = e.pageX - box.left
          let wrapperWidth = wrap.offsetWidth
  
          let ratio = positionX / wrapperWidth
          resizeAt(ratio)
        }
        function resizeAt(ratio) {
          let wrapperWidth = wrap.offsetWidth
          let relativePositionX = ratio * wrapperWidth
          let rightWidth = wrapperWidth - relativePositionX
  
          if (rightWidth / wrapperWidth >= 0.1 && rightWidth / wrapperWidth <= 0.9) {
            rightSidebar.style.width = rightWidth + 'px'
          }
        }
        function getCoords(el) {
          // кроме IE8-
          var box = el.getBoundingClientRect();
        
          var body = document.body;
          var docElem = document.documentElement;
        
          var scrollTop = window.pageYOffset || docElem.scrollTop || body.scrollTop;
          var scrollLeft = window.pageXOffset || docElem.scrollLeft || body.scrollLeft;
        
          var clientTop = docElem.clientTop || body.clientTop || 0;
          var clientLeft = docElem.clientLeft || body.clientLeft || 0;
        
          var top = box.top + scrollTop - clientTop;
          var bottom = box.bottom + scrollTop - clientTop;
          var left = box.left + scrollLeft - clientLeft;
          var right = box.right + scrollLeft - clientLeft;
        
          return {
            pos: window.innerHeight - top < 200 ? true : false,
            top: Math.round(window.innerHeight - top),
            bottom: Math.round(bottom),
            left: Math.round(left),
            right: Math.round(window.innerWidth - right),
          };
        }
        element.resizeAt = (ratio) => {
          resizeAt(ratio)
        }
        element.setLeftSidebar = (v) => {
          leftSidebar.clear()
          leftSidebar.appendChild(v.element)
          return v
        }
        element.setRightSidebar = (v) => {
          rightSidebar.clear()
          rightSidebar.appendChild(v.element)
          return v
        }
  
        return element
      }
    }
  
    resizeAt(ratio) {
      this.element.resizeAt(ratio)
    }
    get sidebar() {
      return this._sidebar
    }
    set sidebar(v) {
      let bound = this
      if (v instanceof UIView) {
        bound._sidebar = this.element.setLeftSidebar(v)
      }
    }
    get detail() {
      return this._detail
    }
    set detail(v) {
      let bound = this
      if (v instanceof UIView) {
        bound._detail = this.element.setRightSidebar(v)
      }
    }
}