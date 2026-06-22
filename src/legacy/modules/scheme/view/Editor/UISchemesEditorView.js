import GRes from 'GRes'
import { v4 as UUID } from 'uuid'
import UIView from 'UIKit/View'
import VResizeDirection from '../../model/VResizeDirection.js'
import VDistributeDirection from '../../model/VDistributeDirection.js'
import VMutual from '../../model/VMutual.js'
import VPoint from '../../model/VPoint.js'
import VFrame from '../../model/VFrame.js'
import VCommand from '../../model/commands/VCommand.js'
import VCommandTypes from '../../model/commands/VCommandTypes.js'
import VCommandExecutor from '../../model/commands/VCommandExecutor.js'

import AllocationType from '../../model/AllocationType.js'
import VAlignDirection from '../../model/VAlignDirection.js'
import UIChartNode from '../Elements/UIChartNode.js'
import UIPopupMenu from 'UIKit/PopupMenu'
import ChartClipboard from './ChartClipboard.js'
import UIChartGroup from '../Elements/UIChartGroup.js'
import { GChartRes } from '../../model/res/index.js'
import ElementLibs from '../../model/ElementLibs.js'
import UIChartAllocationView from './UIChartAllocationView.js'
import UISchemeView from '../Scheme/UISchemeView.js'
import VHistoryManager from '../../model/history/VHistoryManager.js'
import VHistoryItem from '../../model/history/VHistoryItem.js'


import '../main.scss'
import './editor.scss'
//import UIChartElementBreaker from "../Elements/UIChartElementBreaker.js"
//GOVNOCODE!!!
//import UIAlertController from 'UIKit/AlertController'


class UIChartConstraintLine extends UIView {}
class UIChartConstraintVerticalLine extends UIChartConstraintLine {
  constructor(originX) {
    super()
    let bundle = this
    bundle.element = createElement(originX)

    function createElement(originX) {
      let element = document.createElement('div')
      element.classList.add('chart-constraint--vertical-line')

      element.style.left = originX + 'px'
      return element
    }
  }
}

class UIChartConstraintHorizontalLine extends UIChartConstraintLine {
  constructor(originY) {
    super()
    let bundle = this
    bundle.element = createElement(originY)

    function createElement(originY) {
      let element = document.createElement('div')
      element.classList.add('chart-constraint--horizontal-line')

      element.style.top = originY + 'px'
      return element
    }
  }
}

export default class UISchemesEditorView extends UISchemeView {
  constructor(config) {
    super(config)
    let bundle = this
    bundle.selectedNodes = []
    bundle.dataSource = null
    bundle.currentPoint = new VPoint(20, 20)
    bundle.clipboard = new ChartClipboard()
    bundle.allocationArea = new UIChartAllocationView()
    bundle.command = null
    bundle.history = new VHistoryManager()
    bundle.element = new ElementForm()
    bundle.executor = new VCommandExecutor(bundle)

    bundle.popupmenu = new UIPopupMenu().create(GChartRes.area.popupmenu.items)
    bundle.popupmenu.on('select', function (e) {
      switch (e.name) {
        case 'past':
          bundle.paste()
          break
      }
    })

    function ElementForm() {
      let currentElement = null
      let isElementResized = false
      let isElementDroped = false
      let resizeDirection = VResizeDirection.DIRECTION_WITHOUT
      let tmrStickyMouse = null
      //let nearbyElements = null
      let startPoint = new VPoint(0.0, 0.0)
      let prevPoint = new VPoint(0.0, 0.0)
      let acpect = 0

      let element = document.createElement('div')
      element.classList.add('schematic-space--holder')

      let space = document.createElement('div')
      space.classList.add('schematic-space')

      element.appendChild(space)

      space.onmousedown = (event) => {
        if (event.button == 0) {
          //Нажата левая кнопка
          if (event.target == space) {
            //Нажатие кнопки мыши по пустому полю
            bundle.unselectAll()
            bundle.allocationArea.begin(bundle._relativePointOfEvent(event))
            space.appendChild(bundle.allocationArea.element)
            bundle.allocationArea.show()

            bundle.command = new VCommand(VCommandTypes.COMMAND_SELECT)

            return true
          } else {
            for (let node of bundle.selectedNodes) {
              for (let it of node.anchors) {
                if (it.element == event.target) {
                  bundle.command = new VCommand(VCommandTypes.COMMAND_RESIZE)
                  bundle.command.begin(bundle.selectedNodes, it.direction)
                  isElementResized = true
                  resizeDirection = it.direction

                  return true
                }
              }
            }

            let node = bundle.topNodeFromPoint(
              new VPoint(event.pageX, event.pageY),
            )
            if (node instanceof UIChartNode) {
              if (bundle.selectedNodes.includes(node)) {
                bundle.command = new VCommand(VCommandTypes.COMMAND_MOVE)
                bundle.command.begin(bundle.selectedNodes, null)

                isElementDroped = true

                return true
              } else {
                //Мы попали в элемент, который не выделен ранее - мы его выделим
                //Для этого используем новую совершенную технологию ))
                bundle.command = new VCommand(VCommandTypes.COMMAND_SELECT_ONCE) //Создали команду типа SELECT
                bundle.command.begin([node])
                return true
              }
            }
          }
        }
      }
      space.onmouseenter = (event) => {}
      // space.onclick = (event) => {
      //   event.preventDefault()
      //   bundle.emit("click", event)
      // }
      space.onmouseleave = function (e) {
        isElementResized = false
        isElementDroped = false
        if (space.contains(bundle.allocationArea.element)) {
          bundle.allocationArea.remove()
        }
        space.onselectstart = function () {
          return true
        }
        bundle.emit('mouseLeave', null)
      }
      space.onmouseup = function (event) {
        if (event.button == 0) {
          if (space.contains(bundle.allocationArea.element)) {
            bundle.allocationArea.remove()
          }
          if (event.target == space) {
            //Нажатие кнопки мыши по пустому полю
            if (
              bundle.command &&
              bundle.command.type == VCommandTypes.COMMAND_SELECT_ONCE
            )
              bundle.command.cancel()
          } else {
            let node = bundle.topNodeFromPoint(
              new VPoint(event.pageX, event.pageY),
            )
            if (node instanceof UIChartNode) {
              if (
                bundle.command &&
                bundle.command.type == VCommandTypes.COMMAND_SELECT_ONCE &&
                bundle.command.notIn(node)
              )
                bundle.command.cancel()
            }
          }

          console.log('MOUSEUP = ', bundle.command)

          if (bundle.command && bundle.command.isBeginning) {
            try {
              bundle.command = bundle.executor.execute(bundle.command)
              bundle.command = null
            } catch (err) {
              console.error(err)
            }
          }

          isElementResized = false
          isElementDroped = false
          currentElement = null

          //nearbyElements = null
        }
        space.onselectstart = function (event) {
          return true
        }
      }
      space.onfocus = (e) => {
        console.log('ON_FOCUS', e)
      }
      space.onblur = (e) => {
        console.log('ON_BLUR', e)
      }
      space.onmousemove = (e) => {
        let eventPoint = bundle._relativePointOfEvent(e)

        if (space.contains(bundle.allocationArea.element)) {
          //Рамка выделения есть на плоскости
          bundle.allocationArea.end(eventPoint)
          let nodes = bundle.nodesFromArea(
            bundle.allocationArea.rect,
            bundle.allocationArea.type,
          )
          bundle.command.begin(nodes)

          //bundle.unselectAll()
          //if (nodes.length) bundle.select(nodes)
          return false
        }

        //_refreshStickyMouseTimer()
        let shiftX = e.movementX
        let shiftY = e.movementY

        if (isElementResized)
          setTimeout(() => {
            bundle.selectedNodes.forEach((it) => {
              it.resize(shiftX, shiftY, resizeDirection, acpect, bundle.scale)
            })
          }, 60)

        if (isElementDroped)
          setTimeout(() => {
            bundle.selectedNodes.forEach((it) => {
              it.move(shiftX, shiftY, bundle.scale)
            })
          }, 0)

        if (currentElement) {
          let elementFrame = getElementFrame(currentElement)
          if (e.shiftKey && acpect == 0) {
            acpect = elementFrame.width / elementFrame.height
          } else if (!e.shiftKey) {
            acpect = 0
          }
        }

        bundle.emit('mouseMove', {
          point: eventPoint,
          offset: new VPoint(shiftX, shiftY),
        })

        //nearbyElements = null
        //let nearbyCollection = document.querySelectorAll(".chart-node, .baseline")
        //let dMinNearby = Infinity
        /*
            nearbyCollection.forEach(it => {
              if (currentElement != it) {
                let itemFrame = new VFrame(0,0,0,0) //bundle.getFrame(it)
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
        */
      }
      space.oncontextmenu = (event) => {
        let point = new VPoint(event.pageX, event.pageY)

        if (event.target == space) {
          //Нажатие кнопки мыши по пустому полю
          bundle.unselectAll()
          bundle.currentPoint = bundle._relativePointOfEvent(event)
          bundle.popupmenu.show(event)
          event.preventDefault()
          return false
        } else {
          let node = bundle.topNodeFromPoint(point)

          if (node instanceof UIChartNode) {
            if (!bundle.selectedNodes.includes(node)) {
              bundle.unselectAll()
              bundle.select([node])
            }
            let menu = bundle.contextMenuFromNode(node)
            menu.show(event)
            event.preventDefault()
          }
        }
      }
      function _findNodeHolder(node) {
        if (!node) return null
        else if (node == element || node == document.body) return null
        else if (node.classList.contains('chart-node')) return node
        else return _findNodeHolder(node.parentNode)
      }
      function _clearStickyMouseTimer() {
        if (tmrStickyMouse) {
          clearTimeout(tmrStickyMouse)
          tmrStickyMouse = null
        }
      }
      function _setStickyMouseTimer() {
        tmrStickyMouse = setTimeout(() => {
          magneticAt()
        }, 300)
      }
      function _refreshStickyMouseTimer() {
        _clearStickyMouseTimer()
        _setStickyMouseTimer()
      }
      function magneticAt(int = false) {
        if (typeof int !== 'boolean') int = false
        if (!currentElement) return

        //let elementFrame = null
        if (currentElement) {
          elementFrame = getElementFrame(currentElement)
        }
        /*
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
                if (isElementDroped) { 
                  bundle.selectedNodes[0].move(shiftX, shiftY, 1.0)
                } else if (isElementResized) {
                  if(bundle.selectedNodes instanceof Array && bundle.selectedNodes.length) { 
                    bundle.selectedNodes[0].resize(shiftX, shiftY, resizeDirection, bundle.scale)
                  }
                }
                return
              }
            }
          }
        })
        */
      }
      function getElementFrame(element) {
        let box = space.getBoundingClientRect()
        let y = space.offsetTop
        let x = space.offsetLeft
        //return new VFrame(x, y, box.width, box.height)
        return new VFrame(
          x,
          y,
          box.width / bundle.scale,
          box.height / bundle.scale,
        )
      }
      element.zoom = (size) => {
        space.style.transform = `scale(${size})`
      }
      space.getFrame = function (el) {
        return getElementFrame(el)
      }
      element.pointOfEvent = (event) => {
        let rect = space.getBoundingClientRect()
        return new VPoint(event.clientX - rect.x, event.clientY - rect.y)
      }
      element.addSubview = (node) => {
        if (!(node instanceof UIChartNode))
          throw new Error(
            'Only UIChartNode elements can be added to the schematic space.',
          )
        if (node.element instanceof HTMLElement) space.appendChild(node.element)
      }
      element.clear = () => {
        space.clear()
      }
      return element
    }
  }
  contextMenuFromNode(node) {
    let bundle = this
    let menu = new UIPopupMenu().create(GChartRes.node.edit.popupmenu.items)
    menu.on('select', function (e) {
      switch (e.name) {
        case 'edit':
          //bundle.select([node])
          break
        case 'up':
          node.up()
          break
        case 'down':
          node.down()
          break
        case 'copy':
          if (
            bundle.selectedNodes instanceof Array &&
            bundle.selectedNodes.length
          )
            bundle.copy(bundle.selectedNodes)
          break
        case 'delete':
          bundle.removeNodes(node)
          break
      }
    })
    return menu
  }
  addNodes(nodes) {
    if (!(nodes instanceof Array))
      throw new Error("Invalid 'nodes' parameter. Expected Array<UIChartNode>")
    let bundle = this
    nodes.forEach((it) => {
      bundle.addNode(it, null, null)
    })

    bundle.select(nodes)
  }
  isExistName(name) {
    let bundle = this
    function _isExist(nodes, name) {
      if (nodes instanceof Array && nodes.length) {
        for (let i = 0; i <= nodes.length - 1; i++) {
          if (nodes[i]?.name == name) return true
          if (nodes[i]?.childNodes instanceof Array) {
            if (_isExist(nodes[i].childNodes, name)) return true 
          }
        }
      }
      return false
    }
    return _isExist(bundle.childNodes, name)
  }
  generateUniqueNameOfNode(prefix){
    let bundle = this
    let attempt = 0
    function _generateFromAutoincrement(){
      let _name = ''
      attempt++
      bundle.autoIncrement++

      if (attempt <= 9) _name = prefix + '_' + bundle.autoIncrement
      else { return prefix + '_' + UUID() }
      if (bundle.isExistName(_name)) return _generateFromAutoincrement() 
      else return _name
    }
    return _generateFromAutoincrement()
        
  }
  addNode(node, params, frame) {
    let bundle = this
    let chartFrame = bundle.element.getBoundingClientRect()
    
    //////////////////////////////ДОБАВЛЕНИЕ НОВЫХ ПЕРЕДЕЛАТЬ!!! START///////////////////////////////
    if (frame instanceof VFrame) {
      node.frame = VFrame.from(frame)
    } else {
      let _frame = VFrame.from(node.frame)
      _frame.x = chartFrame.width / 2
      _frame.y = chartFrame.height / 2
      node.frame = _frame
    }
    //////////////////////////////ДОБАВЛЕНИЕ НОВЫХ END///////////////////////////////

    if (params instanceof Object) node.parameters = params
    if (params?.name === undefined) { 
      node.name = bundle.generateUniqueNameOfNode(node.type)
    }

    bundle.element.addSubview(node)
    bundle.childNodes.push(node)
    console.log('addNode', node)
    return node
  }
  removeNodes(nodes) {
    let bundle = this

    if (nodes instanceof UIChartNode) {
      nodes.remove()
      bundle.childNodes.removeFirst(nodes)
    } else if (nodes instanceof Array) {
      nodes.forEach((it) => {
        bundle.removeNodes(it)
      })
    }
    bundle.emit('beforeRemove', nodes)

    ////////////////////////////++++++++++++++++++++++++++++
    // if (bundle.selectedNodes == node) {
    //   bundle.emit("beforeRemove", bundle.selectedNodes)
    //   bundle.selectedNodes = []
    // }
    ////////////////////////////++++++++++++++++++++++++++
  }
  publish(obj) {
    let bundle = this
    if (typeof obj == 'string') {
      let nodes = this.nodeSelectorAt(obj)
      nodes.forEach((it) => {
        it.setParameter(arguments[1], arguments[2])
      })
    } else if (obj instanceof Array) {
      obj.forEach((it) => {
        bundle.publish(it.name, it.parameter, it.value)
      })
    }
  }
  selectAt(name) {
    //Выбор возмое только для одного элемента
    let nodes = this.nodeSelectorAt(name)
    if (nodes[0]) nodes[0].select()
  }
  paste() {
    let bundle = this
    let currentPoint = bundle.currentPoint
    let items = bundle.clipboard.read()

    let pastedNodes = []

    if (items instanceof Array) {
      let frameOfNodes = bundle.getFrameOfNodes(items)
      items.forEach((it) => {
        pastedNodes.push(
          _pastToPoint(
            it,
            new VPoint(
              currentPoint.x + (it.frame.x - frameOfNodes.x),
              currentPoint.y + (it.frame.y - frameOfNodes.y),
            ),
          ),
        )
      })

      bundle.select(pastedNodes)
    } else if (items instanceof UIChartNode) {
      pastedNodes.push(_pastToPoint(items, currentPoint))
      bundle.select(pastedNodes)
    }

    function _pastToPoint(item, point) {
      if (!(item instanceof UIChartNode))
        throw new Error('Item to past mast by UIChartNode')
      let _node = UIChartNode.copy(bundle, item) //Контекст нужен для создания вложенных объектов ??? перенести функцию в этот контекст ???
      _node.frame.point = point
      return bundle.addNode(_node, null, _node.frame)
    }
  }
  copy(items) {
    let bundle = this
    if (items instanceof UIChartNode) bundle.clipboard.write(items)
    else if (items instanceof Array) bundle.clipboard.write(items)
  }
  select(nodes) {
    let bundle = this
    if (nodes instanceof Array) {
      nodes.forEach((it) => {
        it.highlight()
      })

      bundle.selectedNodes = nodes
      bundle.emit('select', bundle.selectedNodes)
    }
  }
  unselectAll() {
    let bundle = this
    if (bundle.selectedNodes.length == 0) return

    bundle.childNodes.forEach((it) => {
      it.unhighlight()
    })
    bundle.selectedNodes = []
  }
  topNodeFromPoint(point) {
    let bundle = this
    let nodes = bundle.nodesPromPoint(point)
    if (!nodes.length) return null

    nodes = nodes.sort((n1, n2) => {
      return n1.elevation > n2.elevation
    })
    return nodes[nodes.length - 1]
  }
  nodesPromPoint(point) {
    if (!(point instanceof VPoint))
      throw new Error("Invalid 'point' parameter. Expected VPoint.")
    let bundle = this
    let res = []
    bundle.childNodes.forEach((it) => {
      if (it instanceof UIChartNode) {
        let _frame = it.rect
        if (
          _frame.top <= point.y &&
          _frame.left <= point.x &&
          _frame.bottom >= point.y &&
          _frame.right >= point.x
        ) {
          res.push(it)
        }
      }
    })
    return res
  }
  nodesFromArea(rect, type) {
    if (!(rect instanceof VFrame))
      throw new Error("Invalid 'rect' parameter. Expected VFrame.")
    if (typeof type == 'undefined') type == AllocationType.COVER

    let bundle = this
    let res = []

    if (type == AllocationType.COVER) {
      bundle.childNodes.forEach((it) => {
        if (it instanceof UIChartNode) {
          let itFrame = it.rect
          if (
            itFrame.top >= rect.top &&
            itFrame.left >= rect.left &&
            itFrame.bottom <= rect.bottom &&
            itFrame.right <= rect.right
          ) {
            res.push(it)
          }
        }
      })
    } else if (type == AllocationType.SECANT) {
      bundle.childNodes.forEach((it) => {
        if (it instanceof UIChartNode) {
          let itFrame = it.rect
          if (
            ((itFrame.left <= rect.left && itFrame.right >= rect.left) ||
              (itFrame.left <= rect.right && itFrame.right >= rect.right) ||
              (itFrame.left >= rect.left && itFrame.right <= rect.right)) &&
            ((itFrame.top <= rect.top && itFrame.bottom >= rect.top) ||
              (itFrame.top <= rect.bottom && itFrame.bottom >= rect.bottom) ||
              (itFrame.top >= rect.top && itFrame.bottom <= rect.bottom))
          ) {
            res.push(it)
          }
        }
      })
    }
    return res
  }
  setNodesParameters(nodes, parameters) {
    if (!(nodes instanceof Array))
      throw new Error('Illigal nodes parameter. Expected Array<UIChartNode>')
    if (!(parameters instanceof Object))
      throw new Error("Illigal 'parameters' parameter. Expected Object")
    let bundle = this
    nodes.forEach((it) => {
      bundle.setNodeParameters(it, parameters)
    })
  }
  setNodesFrame(nodes, frame) {
    if (!(nodes instanceof Array))
      throw new Error('Illigal nodes parameter. Expected Array<UIChartNode>')
    if (!(frame instanceof Object))
      throw new Error("Illigal 'frame' parameter. Expected Object")
    let bundle = this

    nodes.forEach((it) => {
      bundle.setNodeFrame(it, frame)
    })
  }
  setNodeParameters(node, parameters) {
    let bundle = this
    if (!(node instanceof UIChartNode))
      throw new Error('Illigal node parameter. Expected UIChartNode')
    if (!(parameters instanceof Object))
      throw new Error("Illigal 'parameters' parameter. Expected Object")
    console.log('setNodeParameters', node, parameters)
    
    Object.keys(parameters).forEach((key) => {
      //if (key === 'name' && bundle.isExistName(parameters[key])) { 
      //  throw new Error(`Duplicate unique name '${parameters[key]}'`)
      //}
      node.setParameter(key, parameters[key])
    })
  }
  setNodeFrame(node, frame) {
    if (!(node instanceof UIChartNode))
      throw new Error('Illigal node parameter. Expected UIChartNode')
    if (!(frame instanceof Object))
      throw new Error('Illigal frame parameter. Expected Object')

    node.frame = VFrame.from(frame)
  }
  align(nodes, direct) {
    let bundle = this
    let minX = Infinity
    let minY = Infinity
    let maxX = 0
    let maxY = 0
    let centerX = 0
    let centerY = 0

    switch (direct) {
      case VAlignDirection.DIRECTION_LEFT:
        minX = Infinity
        nodes.forEach((it) => {
          let frame = it.frame
          if (Math.min(frame.x, minX) < minX) minX = Math.min(frame.x, minX)
        })
        nodes.forEach((it) => {
          let _frame = it.frame
          _frame.x = minX
          it.frame = _frame
        })
        break
      case VAlignDirection.DIRECTION_TOP:
        minY = Infinity
        nodes.forEach((it) => {
          let frame = it.frame
          if (Math.min(frame.y, minY) < minY) minY = Math.min(frame.y, minY)
        })
        nodes.forEach((it) => {
          let _frame = it.frame
          _frame.y = minY
          it.frame = _frame
        })
        break
      case VAlignDirection.DIRECTION_RIGHT:
        maxX = 0
        nodes.forEach((it) => {
          let frame = it.frame
          if (Math.max(frame.right, maxX) > maxX)
            maxX = Math.max(frame.right, maxX)
        })
        nodes.forEach((it) => {
          let _frame = it.frame
          _frame.x = maxX - _frame.width
          it.frame = _frame
        })
        break
      case VAlignDirection.DIRECTION_BOTTOM:
        maxY = 0
        nodes.forEach((it) => {
          let frame = it.frame
          if (Math.max(frame.bottom, maxY) > maxY)
            maxY = Math.max(frame.bottom, maxY)
        })
        nodes.forEach((it) => {
          let _frame = it.frame
          _frame.y = maxY - _frame.height
          it.frame = _frame
        })
        break
      case VAlignDirection.DIRECTION_VERTICAL:
        centerX = 0
        nodes.forEach((it) => {
          let frame = it.frame
          centerX += frame.centerX
        })
        centerX /= nodes.length

        nodes.forEach((it) => {
          let _frame = it.frame
          _frame.x = centerX - _frame.width / 2
          it.frame = _frame
        })
        break
      case VAlignDirection.DIRECTION_HORIZONTAL:
        centerY = 0
        nodes.forEach((it) => {
          let frame = it.frame
          centerY += frame.centerY
        })
        centerY /= nodes.length

        nodes.forEach((it) => {
          let _frame = it.frame
          _frame.y = centerY - _frame.height / 2
          it.frame = _frame
        })
        break
    }
  }
  distribute(nodes, direct) {
    let bundle = this
    let count = nodes.length
    if (count <= 2) return
    let commonIntervals = 0
    let averageInterval = 0

    switch (direct) {
      case VDistributeDirection.DIRECTION_VERTICAL:
        let minY = Infinity
        let maxY = 0
        let commonHeight = 0
        let fullHeight = 0
        nodes.forEach((it) => {
          let frame = it.frame
          commonHeight += frame.height

          if (Math.min(frame.y, minY) < minY) minY = Math.min(frame.y, minY)
          if (Math.max(frame.bottom, maxY) > maxY)
            maxY = Math.max(frame.bottom, maxY)
        })

        fullHeight = maxY - minY
        commonIntervals = fullHeight - commonHeight
        if (commonIntervals > 0) {
          averageInterval = parseInt(commonIntervals / (count - 1))
        }
        commonHeight = 0

        nodes = nodes.sort((a, b) => {
          return a.frame.y > b.frame.y
        })
        for (let i = 0; i < count; i++) {
          let it = nodes[i]
          let _frame = it.frame
          _frame.y = minY + commonHeight + i * averageInterval
          it.frame = _frame
          commonHeight += _frame.height
        }
        break
      case VDistributeDirection.DIRECTION_HORIZONTAL:
        let minX = Infinity
        let maxX = 0
        let commonWidth = 0
        let fullWidth = 0

        nodes.forEach((it) => {
          let frame = it.frame
          commonWidth += frame.width
          if (Math.min(frame.x, minX) < minX) minX = Math.min(frame.x, minX)
          if (Math.max(frame.right, maxX) > maxX)
            maxX = Math.max(frame.right, maxX)
        })

        fullWidth = maxX - minX
        commonIntervals = fullWidth - commonWidth
        if (commonIntervals > 0) {
          averageInterval = parseInt(commonIntervals / (count - 1))
        }
        commonWidth = 0

        nodes = nodes.sort((a, b) => {
          return a.frame.x > b.frame.x
        })
        for (let i = 0; i < count; i++) {
          let it = nodes[i]
          let _frame = it.frame
          _frame.x = minX + commonWidth + i * averageInterval
          it.frame = _frame
          commonWidth += _frame.width
        }
        break
    }
  }
  getFrameOfNodes(nodes) {
    let minX = Infinity
    let minY = Infinity
    let maxX = 0
    let maxY = 0
    nodes.forEach((it) => {
      let frame = it.frame
      if (Math.min(frame.y, minY) < minY) minY = Math.min(frame.y, minY)
      if (Math.max(frame.bottom, maxY) > maxY)
        maxY = Math.max(frame.bottom, maxY)
      if (Math.min(frame.x, minX) < minX) minX = Math.min(frame.x, minX)
      if (Math.max(frame.right, maxX) > maxX) maxX = Math.max(frame.right, maxX)
    })
    return new VFrame(minX, minY, maxX - minX, maxY - minY)
  }
  group(nodes) {
    let bundle = this
    let frame = bundle.getFrameOfNodes(nodes)

    bundle.unselectAll()
    nodes.forEach((it) => {
      bundle.removeNodes(it)
    })

    let group = new UIChartGroup(frame)

    group.addNode(nodes)
    bundle.addNode(group, null, frame)
    bundle.select([group])
  }
  ungroup(nodes) {
    let node = nodes[0]
    let bundle = this
    let arr = []

    if (node instanceof UIChartGroup) {
      let _frame = node.frame
      let _arr = node.childNodes
      _arr.forEach((it) => {
        it.shift(-1 * _frame.x, -1 * _frame.y)
        arr.push(bundle.addNode(it, it.parameters, it.frame))
      })
      bundle.removeNodes(node)

      bundle.select(arr)
    }
  }
  exec(command) {
    let bundle = this
    return bundle.executor.execute(command)
  }
}
