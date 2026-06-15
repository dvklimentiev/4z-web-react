import UIView from "UIKit/View"
import VResizeDirection from "../../model/VResizeDirection.js"
import VMutual from "../../model/VMutual.js"
import VPoint from "../../model/VPoint.js"
import VFrame from "../../model/VFrame.js"
import UIChartNode from '../Elements/UIChartNode.js'
import UIPopupMenu from 'UIKit/PopupMenu'
import ChartClipboard from "./ChartClipboard.js"
import GRes from 'GRes'
import { GChartRes } from '../../model/res'

import '../main.scss'
import './editor.scss'


export default class UIChartEditorView extends UIView {
  constructor() {
    super()
    
    let bundle = this

    bundle.chartNodes = []
    bundle.dataSource = null
    bundle.currentNode = null
    bundle.currentPoint = new VPoint(20, 20)
    bundle.scale = 1.0
    bundle.clipboard = new ChartClipboard()

    bundle.element = new ElementForm()

    bundle.popupmenu = (new UIPopupMenu()).create(GChartRes.area.popupmenu.items)
    bundle.popupmenu.on("select" , function(e){
      switch (e.name) {
        case 'past':
          bundle.past()
        break
      }
    })

    function ElementForm() {
      let currentElement = null
      let isElementResized = false
      let isElementDroped = false
      let resizeDirection = VResizeDirection.DIRECTION_WITHOUT
      let tmrStickyMouse = null
      let nearbyElements = null
      let startPoint = new VPoint(0.0, 0.0)
      let prevPoint = new VPoint(0.0, 0.0)
      let acpect = 0


      let element = document.createElement("div")
      element.classList.add("chart-viewer")

      element.onmousedown = function (event) {
        if (event.target.classList.contains("holder-anchor")) {
          if (event.target.classList.contains("_position--top-left")) {
            resizeDirection = VResizeDirection.DIRECTION_LEFT_TOP
          } else if (event.target.classList.contains("_position--top-center")) {
            resizeDirection = VResizeDirection.DIRECTION_TOP
          } else if (event.target.classList.contains("_position--top-right")) {
            resizeDirection = VResizeDirection.DIRECTION_RIGHT_TOP
          } else if (event.target.classList.contains("_position--right-center")) {
            resizeDirection = VResizeDirection.DIRECTION_RIGHT
          } else if (event.target.classList.contains("_position--bottom-right")) {
            resizeDirection = VResizeDirection.DIRECTION_RIGHT_BOTTOM
          } else if (event.target.classList.contains("_position--bottom-center")) {
            resizeDirection = VResizeDirection.DIRECTION_BOTTOM
          } else if (event.target.classList.contains("_position--bottom-left")) {
            resizeDirection = VResizeDirection.DIRECTION_LEFT_BOTTOM
          } else if (event.target.classList.contains("_position--left-center")) {
            resizeDirection = VResizeDirection.DIRECTION_LEFT
          } else {
            resizeDirection = VResizeDirection.DIRECTION_RIGHT_BOTTOM
          }

          prevPoint.x = event.x
          prevPoint.y = event.y
          isElementResized = true
          currentElement = event.target.parentNode
        } else {
          let holder = _findNodeHolder(event.target)
          if (holder) {
            prevPoint.x = event.x
            prevPoint.y = event.y

            isElementDroped = true
            currentElement = holder
          }
        }

        if (currentElement) {
          currentElement.classList.add("active")
        }
      }
      element.onmouseleave = element.onmouseup = function (e) {
        if (nearbyElements instanceof Array) nearbyElements.forEach(it => {
          it.classList.remove("nearby")
        })

        if (currentElement) {
          currentElement.classList.remove("active")
        }

        isElementResized = false
        isElementDroped = false
        currentElement = null
        nearbyElements = null

        element.onselectstart = function () { return true }
      }
      element.onmousemove = function (e) {
        if (currentElement instanceof HTMLElement) {
          _refreshStickyMouseTimer()
          let shiftX = e.movementX //e.pageX - prevPoint.x
          let shiftY = e.movementY //e.pageY - prevPoint.y
          nearbyElements = null

          if (currentElement) {
            let elementFrame = getElementFrame(currentElement)
            if (e.shiftKey && acpect == 0) {
              acpect = elementFrame.width / elementFrame.height
            } else if (!e.shiftKey) {
              acpect = 0
            }

            let nearbyCollection = document.querySelectorAll(".chart-node-holder, .baseline")
            let dMinNearby = Infinity

            nearbyCollection.forEach(it => {
              if (currentElement != it) {
                let itemFrame = getElementFrame(it)
                let mutVertical = null
                let mutHorizontal = null
                let edgeX = Infinity
                let edgeY = Infinity

                let dCenterX = elementFrame.centerX - itemFrame.centerX

                if (Math.abs(dCenterX) < 10) { //Вертикаьные оси совпадают
                  mutVertical = VMutual.ALIGN_VERTICALLY
                } else if (dCenterX > 0) {  //Вертикальная ось целевого блока находится слева от текущего 
                  if (dCenterX - (elementFrame.width + itemFrame.width) / 2 <= 10) { //Проекции элементов пересекаются
                    mutVertical = VMutual.CROSSING_LEFT
                  } else { //Проекции элементов НЕ пересекаются
                    mutVertical = VMutual.APPROACHING_LEFT
                  }
                } else if (dCenterX < 0) { //Вертикальная ось целевого блока находится справа от текущего
                  if (-dCenterX - (elementFrame.width + itemFrame.width) / 2 <= 10) { //Проекции элементов пересекаются
                    mutVertical = VMutual.CROSSING_RIGHT
                  } else {//Проекции элементов НЕ пересекаются
                    mutVertical = VMutual.APPROACHING_RIGHT
                  }
                }

                let dCenterY = elementFrame.centerY - itemFrame.centerY
                if (Math.abs(dCenterY) < 10) { //Горизонтальные оси совпадают
                  mutHorizontal = VMutual.ALIGN_HORIZONTALLY
                } else if (dCenterY > 0) {  //Горизонтальная ось целевого блока находится выше текущего 
                  if (dCenterY - (elementFrame.height + itemFrame.height) / 2 <= 20) { //Проекции элементов пересекаются
                    mutHorizontal = VMutual.CROSSING_ABOVE
                  } else { //Проекции элементов НЕ пересекаются
                    mutHorizontal = VMutual.APPROACHING_ABOVE
                  }
                } else if (dCenterY < 0) { //Горизонтальная ось целевого блока находится ниже текущего 
                  if (-dCenterY - (elementFrame.height + itemFrame.height) / 2 <= 20) { //Проекции элементов пересекаются
                    mutHorizontal = VMutual.CROSSING_BELOW
                  } else {//Проекции элементов НЕ пересекаются
                    mutHorizontal = VMutual.APPROACHING_BELOW
                  }
                }

                if (mutVertical == VMutual.ALIGN_VERTICALLY || mutVertical == VMutual.CROSSING_LEFT || mutVertical == VMutual.CROSSING_RIGHT) {
                  if (mutHorizontal == VMutual.APPROACHING_ABOVE || mutHorizontal == VMutual.CROSSING_ABOVE) {
                    if (isElementResized && (resizeDirection == VResizeDirection.DIRECTION_LEFT_TOP ||
                      resizeDirection == VResizeDirection.DIRECTION_TOP ||
                      resizeDirection == VResizeDirection.DIRECTION_RIGHT_TOP)) {
                      edgeY = elementFrame.y - (itemFrame.y + itemFrame.height)
                    } else if (isElementResized) {
                      edgeY = Math.abs(dCenterY)
                    } else if (isElementDroped) {
                      edgeY = (elementFrame.y + e.layerY * bundle.scale) - (itemFrame.y + itemFrame.height)
                    }
                  } else if (mutHorizontal == VMutual.APPROACHING_BELOW || mutHorizontal == VMutual.CROSSING_BELOW) {
                    if (isElementResized && (resizeDirection == VResizeDirection.DIRECTION_LEFT_BOTTOM ||
                      resizeDirection == VResizeDirection.DIRECTION_BOTTOM ||
                      resizeDirection == VResizeDirection.DIRECTION_RIGHT_BOTTOM)) {
                      edgeY = itemFrame.y - (elementFrame.y + elementFrame.height)
                    } else if (isElementResized) {
                      edgeY = Math.abs(dCenterY)
                    } else if (isElementDroped) {
                      edgeY = itemFrame.y - (elementFrame.y + e.layerY * bundle.scale)
                    }
                  } else if (mutHorizontal == VMutual.ALIGN_HORIZONTALLY) {
                    edgeY = 0.0
                  }
                }

                if (mutHorizontal == VMutual.ALIGN_HORIZONTALLY || mutHorizontal == VMutual.CROSSING_ABOVE || mutHorizontal == VMutual.CROSSING_BELOW) {
                  if (mutVertical == VMutual.APPROACHING_LEFT || mutVertical == VMutual.CROSSING_LEFT) {
                    if (isElementResized && (resizeDirection == VResizeDirection.DIRECTION_LEFT_TOP ||
                      resizeDirection == VResizeDirection.DIRECTION_LEFT_BOTTOM ||
                      resizeDirection == VResizeDirection.DIRECTION_LEFT)) {
                      edgeX = elementFrame.x - (itemFrame.x + itemFrame.width)
                    } else if (isElementResized) {
                      edgeX = Math.abs(dCenterX)
                    } else if (isElementDroped) {
                      edgeX = (elementFrame.x + e.layerX * bundle.scale) - (itemFrame.x + itemFrame.width)
                    }
                  } else if (mutVertical == VMutual.APPROACHING_RIGHT || mutVertical == VMutual.CROSSING_RIGHT) {
                    if (isElementResized && (resizeDirection == VResizeDirection.DIRECTION_RIGHT_TOP ||
                      resizeDirection == VResizeDirection.DIRECTION_RIGHT_BOTTOM ||
                      resizeDirection == VResizeDirection.DIRECTION_RIGHT)) {
                      edgeX = itemFrame.x - (elementFrame.x + elementFrame.width)
                    } else if (isElementResized) {
                      edgeX = Math.abs(dCenterX)
                    } else if (isElementDroped) {
                      edgeX = itemFrame.x - (elementFrame.x + e.layerX * bundle.scale)
                    }
                  } else if (mutVertical == VMutual.ALIGN_VERTICALLY) {
                    edgeX = 0.0
                  }
                }

                let dNearby = edgeX + edgeY
                if (edgeX < 100 && edgeY < 100) {
                  if (dNearby < dMinNearby) {
                    dMinNearby = dNearby
                    nearbyElements = [it]
                  }
                }
                it.classList.remove("nearby")
              }
            })

            if (nearbyElements) nearbyElements.forEach(it => { it.classList.add("nearby") })

            if (isElementResized) setTimeout(() => {
              resizeAt(currentElement, shiftX, shiftY, resizeDirection)
            }, 60)

            if (isElementDroped) setTimeout(() => {
              moveAt(currentElement, shiftX, shiftY, bundle.scale)
            }, 0)
          }
        }
      }
      element.oncontextmenu = function(e){
        e.preventDefault()
        console.log("currenPoint", {x: e.layerX, y: e.layerY}, new VPoint(e.layerX, e.layerY))
        bundle.currentPoint = new VPoint(e.layerX, e.layerY)

        console.log("currenPoint", {x: e.layerX, y: e.layerY}, bundle.currentPoint)
        
        bundle.popupmenu.show(e)
      }
      function _findNodeHolder(node) {
        if (!node) return null
        else if (node == element || node == document.body) return null
        else if (node.classList.contains("chart-node-holder")) return node
        else return _findNodeHolder(node.parentNode)
      }
      function _clearStickyMouseTimer() {
        if (tmrStickyMouse) {
          clearTimeout(tmrStickyMouse)
          tmrStickyMouse = null
        }
      }
      function _setStickyMouseTimer() {
        tmrStickyMouse = setTimeout(() => { magneticAt() }, 300)
      }
      function _refreshStickyMouseTimer() {
        _clearStickyMouseTimer()
        _setStickyMouseTimer()
      }
      function resizeAt(element, dX, dY, direction) {  //Изменеие размеров	
        if (element) {
          let shiftX = 0
          let shiftY = 0

          switch (direction) {
            case VResizeDirection.DIRECTION_WITHOUT:
              break
            case VResizeDirection.DIRECTION_LEFT_TOP:
              moveAt(element, dX, dY, bundle.scale)
              shiftX = -dX
              shiftY = -dY
              break
            case VResizeDirection.DIRECTION_TOP:
              moveAt(element, 0, dY, bundle.scale)
              shiftX = 0
              shiftY = -dY
              break
            case VResizeDirection.DIRECTION_RIGHT_TOP:
              moveAt(element, 0, dY, bundle.scale)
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
              moveAt(element, dX, 0, bundle.scale)
              shiftX = -dX
              shiftY = dY
              break
            case VResizeDirection.DIRECTION_LEFT:
              moveAt(element, dX, 0, bundle.scale)
              shiftX = -dX
              shiftY = 0
              break
            default:
              shiftX = 0
              shiftY = 0
              break
          }

          let box = currentElement.getBoundingClientRect()


          let cW = box.width // * chartScale
          let cH = box.height //* chartScale 



          if (acpect != 0) {
            if (shiftX) {
              element.style.width = (cW + shiftX) / bundle.scale + 'px'
              element.style.height = Math.round(cW / acpect) / bundle.scale + 'px'
            } else if (shiftY) {
              element.style.height = (cH + shiftY) / bundle.scale + 'px'
              element.style.width = Math.round(cH * acpect) / bundle.scale + 'px'
            }
          } else {
            element.style.width = (cW + shiftX) / bundle.scale + 'px'
            element.style.height = (cH + shiftY) / bundle.scale + 'px'
          }
          if (typeof element.onresize == "function") element.onresize()
        }
      }
      function magneticAt(int = false) {
        if (typeof int !== "boolean") int = false
        if (!currentElement) return

        let elementFrame = null
        if (currentElement) {
          elementFrame = getElementFrame(currentElement)
        }

        if (nearbyElements instanceof Array) nearbyElements.forEach(it => {
          if (currentElement != it) {
            let itemFrame = getElementFrame(it)
            if (elementFrame instanceof VFrame) {
              let shiftX = 0
              let shiftY = 0

              let dCenterX = (itemFrame.centerX - elementFrame.centerX)
              let dCenterY = itemFrame.centerY - elementFrame.centerY
              //Добавлям сопряжение к углам

              let inAreaCenterX = (elementFrame.width + itemFrame.width) / 2 - Math.abs(dCenterX) > 0  //Bool
              let inAreaCenterY = (elementFrame.height + itemFrame.height) / 2 - Math.abs(dCenterY) > 0  //Bool 

              if (inAreaCenterX) {
                let dTopToTop = itemFrame.top - elementFrame.top
                let dTopToBottom = itemFrame.bottom - elementFrame.top

                let dBottomToBottom = itemFrame.bottom - elementFrame.bottom
                let dBottomToTop = itemFrame.top - elementFrame.bottom

                let dLeftX = itemFrame.left - elementFrame.left
                let dRightX = itemFrame.right - elementFrame.right
                //Проверяем расположение блоков
                //Верхний или нижний край элемента расположен в непосредственной близости от горизонтального края блока сопряжения 

                if (Math.abs(dTopToBottom) < 20) {              //Внешнее сопряжение
                  shiftY = dTopToBottom
                } else if (int && Math.abs(dTopToTop) < 20) {          //Внутреннее сопряжение
                  shiftY = dTopToTop
                }

                if (Math.abs(dBottomToTop) < 20) {               //Внешнее сопряжение
                  shiftY = dBottomToTop
                } else if (int && Math.abs(dBottomToBottom) < 20) {     //Внутреннее сопряжение
                  shiftY = dBottomToBottom
                }

                if (Math.abs(shiftY) > 0) {
                  let dMin = Math.min(Math.abs(dCenterX), Math.abs(dLeftX), Math.abs(dRightX))
                  if (dMin < 50) {
                    if (Math.abs(dCenterX) == dMin) {
                      shiftX = dCenterX
                    } else if (Math.abs(dLeftX) == dMin) {
                      shiftX = dLeftX
                    } else if (Math.abs(dRightX) == dMin) {
                      shiftX = dRightX
                    }
                  }
                }
                //moveAt(element, shiftX, shiftY)
              } else
                if (inAreaCenterY) {
                  let dRightToRight = itemFrame.right - elementFrame.right
                  let dRightToLeft = itemFrame.left - elementFrame.right
                  let dLeftToLeft = itemFrame.left - elementFrame.left
                  let dLeftToRight = itemFrame.right - elementFrame.left
                  let dTopY = itemFrame.top - elementFrame.top
                  let dBottomY = itemFrame.bottom - elementFrame.bottom
                  //Левый или правый край элемента расположен в непосредственной близости от горизонтального края блока сопряжения 

                  if (Math.abs(dRightToLeft) < 20) {            //Внешнее сопряжение
                    shiftX = dRightToLeft
                  } else if (int && Math.abs(dRightToRight) < 20) {    //Внутреннее сопряжение
                    shiftX = dRightToRight
                  }

                  if (Math.abs(dLeftToRight) < 20) {            //Внешнее сопряжение
                    shiftX = dLeftToRight
                  } else if (int && Math.abs(dLeftToLeft) < 20) {      //Внутреннее сопряжение
                    shiftX = dLeftToLeft
                  }

                  if (Math.abs(shiftX) > 0) {
                    let dMin = Math.min(Math.abs(dCenterY), Math.abs(dTopY), Math.abs(dBottomY))
                    if (dMin < 50) {
                      if (Math.abs(dCenterY) == dMin) {
                        shiftY = dCenterY
                      } else if (Math.abs(dTopY) == dMin) {
                        shiftY = dTopY
                      } else if (Math.abs(dBottomY) == dMin) {
                        shiftY = dBottomY
                      }
                    }
                  }
                }

              if (Math.abs(shiftX) > 0 || Math.abs(shiftY) > 0) {
                //if(Math.abs(shiftX) > 0) shiftX = Math.sign(shiftX) * ( Math.abs(shiftX) + 1 )
                //if(Math.abs(shiftY) > 0) shiftY = Math.sign(shiftY) * ( Math.abs(shiftY) + 1 )

                if (isElementDroped) moveAt(currentElement, shiftX, shiftY, 1.0)
                else if (isElementResized) {
                  resizeAt(currentElement, shiftX, shiftY, resizeDirection)
                }
                return
              }
            }
          }
        })
      }
      function moveAt(element, dX, dY, scale) {
        if (element) {
          let cX = element.offsetLeft * scale
          let cY = element.offsetTop * scale
          element.style.top = (cY + dY) / scale + 'px'
          element.style.left = (cX + dX) / scale + 'px'
        }
      }
      function getElementFrame(element) {
        let box = element.getBoundingClientRect()
        let y = element.offsetTop
        let x = element.offsetLeft
        return new VFrame(x, y, box.width / bundle.scale, box.height / bundle.scale)
      }
      element.zoom = (size) => {
        element.style.transform = `scale(${size})`
      }
      element.getFrame = function (el) {
        return getElementFrame(el)
      }
      return element
    }
  }

  getFrame(element) {
    let bundle = this
    return bundle.element.getFrame(element)
  }
  zoom(size) {
    this.element.zoom(size)
  }
  zoomIn() {
    let bundle = this
    if (bundle.scale < 3.0) bundle.scale += 0.1
    this.zoom(bundle.scale)
  }
  zoomOut() {
    let bundle = this
    if (bundle.scale > 0.4) bundle.scale -= 0.1
    this.zoom(bundle.scale)
  }
  clear() {
    this.element.clear()
    this.chartNodes = []
  }
  addNode(node, params, frame) {
    let bundle = this
    let chartFrame = bundle.element.getBoundingClientRect()
    node.setParameter("name", node.type + "_" + (bundle.chartNodes.length + 1))

    if (frame instanceof VFrame) {
      node.frame = frame
    } else {
      let _frame = node.frame
        _frame.x = chartFrame.width/2
        _frame.y = chartFrame.height/2
        node.frame = _frame
    }
    if (params instanceof Object) node.parameters = params

    bundle.element.appendChild(node.element)



    let popupmenu = (new UIPopupMenu()).create(GChartRes.node.edit.popupmenu.items)
    popupmenu.on("select" , function(e){
      switch (e.name) {
        case 'edit':
          _handleSelectChartNode.apply(bundle, [node])
        break
        case 'up':
          node.up()
          _handleSelectChartNode.apply(bundle, [node])
        break  
        case 'down':
          node.down()
          _handleSelectChartNode.apply(bundle, [node])
        break
        case 'copy':
          _handleCopyChartNode.apply(bundle, [node])
        break  
        case 'delete':
          _handleRemoveChartNode.apply(bundle, [node])
        break
      }
    })


    node.element.addEventListener("mouseenter", e => {
      node.highlight()
    })

    node.element.addEventListener("mouseleave", e => {
      if (node != bundle.currentNode) {
        node.unhighlight()
      }
    })
    /////+++++++++++
    node.element.addEventListener("mousedown", e => {
      bundle.element.querySelectorAll(".chart-node-holder.select").forEach(it => {
        if (it != node.element) it.classList.remove("select")
      })
    })
    //////++++++++++
    node.on("select", _handleSelectChartNode.bind(bundle))

    node.element.addEventListener("contextmenu", e => {
      e.preventDefault()
      popupmenu.show(e)
      e.stopPropagation()
    }, true)

    function _handleSelectChartNode(node) {
      let bundle = this
      node.highlight()
      bundle.currentNode = node
      bundle.emit("select", bundle.currentNode)
    }
    function _handleCopyChartNode(node) {   
      console.log("COPY HANDLER = ", node)
      let bundle = this     
      bundle.copy(node)
    }
    function _handleRemoveChartNode(node) {
      let bundle = this
      bundle.removeNode(node)
    }

    bundle.chartNodes.push(node)
  }
  removeNode(node) {
    let bundle = this
    if (bundle.currentNode == node) {
      bundle.emit("beforeRemove", bundle.currentNode)
      bundle.currentNode = null
    }
    node.element.remove()
    bundle.chartNodes.removeFirst(node)
  }
  nodeSelectorAt(name) {
    let bundle = this
    return bundle.chartNodes.filter((it) => it.name == name)
  }
  publish(obj) {
    let bundle = this
    if (typeof obj == "string") {
      let nodes = this.nodeSelectorAt(obj)
      nodes.forEach(it => { it.setParameter(arguments[1], arguments[2]) })
    } else if (obj instanceof Array) {
      obj.forEach(it => {
        bundle.publish(it.name, it.parameter, it.value)
      })
    }
  }
  highlight(name) {
    let nodes = this.nodeSelectorAt(name)
    nodes.forEach(it => { it.highlight() })
  }
  unhighlight(name) {
    let nodes = this.nodeSelectorAt(name)
    nodes.forEach(it => { it.unhighlight() })
  }
  select(name) {
    //Выбор возмое только для одного элемента
    let nodes = this.nodeSelectorAt(name)
    if (nodes[0]) nodes[0].select()
  }
  past(){
    let bundle = this
    let item = bundle.clipboard.read()
    if (item instanceof UIChartNode) {
      let _node = UIChartNode.copy(item)
      let _frame = item.frame
      _frame.point = bundle.currentPoint
      bundle.addNode(_node, null, _frame)
    }
  }
  copy(node){
    let bundle = this
    if (node instanceof UIChartNode) bundle.clipboard.write(node)
    else if (bundle.currentNode instanceof UIChartNode) bundle.clipboard.write(bundle.currentNode)
  }
  get model() {
    let bundle = this
    let model = { nodes: [], dataSource: null }

    bundle.chartNodes.forEach(it => {
      let itemFrame = bundle.getFrame(it.element)
      model.nodes.push({
        type: it.type,
        frame: itemFrame,
        parameters: it.parameters
      })
    })
    return model
  }
  get modelInfo() {
    let bundle = this
    let data = []

    bundle.chartNodes.forEach(it => {
      data.push({
        type: it.type,
        parameters: it.parameters
      })
    })

    return data
  }
}