import UIView from "UIKit/View"
import VPoint from "../../model/VPoint.js"
import VFrame from "../../model/VFrame.js"
import UIChartGroup from '../Elements/UIChartGroup.js'
import ElementLibs from '../../model/ElementLibs.js'
import '../main.scss'
import './scheme.scss'
import UIChartNode from "../Elements/UIChartNode.js"


export default class UISchemeView extends UIView {
  constructor(config) {
    super() 
    let bundle = this
    bundle.libs = new ElementLibs(config)
    bundle.childNodes = []
    bundle.scale = 1.0
    bundle.currentNode = null //??
    bundle.autoIncrement = 0

    bundle.element = new ElementForm()

    function ElementForm(){ 
      let element = document.createElement("div")
      element.classList.add("schematic-space--holder")

      let space = document.createElement("div")
      space.classList.add("schematic-space")
      
      element.appendChild(space)

      element.zoom = (size) => {
        let s = parseFloat(size)
        let t = (s - 1) * 50 
        space.style.transform = `translate(${t}%, ${t}%) scale(${s})`
      }
      element.addSubview = (node) => {
        if (!(node instanceof UIChartNode)) throw new Error('Only UIChartNode elements can be added to the schematic space.')
        if (node.element instanceof HTMLElement) space.appendChild(node.element)
      }

      element.clear = () => {
        space.clear()
      }

      element.pointOfEvent = (event) => {
        let rect = space.getBoundingClientRect()
        return new VPoint(event.clientX - rect.x, event.clientY - rect.y)
      }

      return element
    }
  }
  get model() {
    let bundle = this
    let model = { nodes: bundle.childNodes.reduce((acc, it) => {acc.push(it.model); return acc}, []), dataSource: null, autoIncrement: bundle.autoIncrement }
    return model
  }
  countOfNodesTree(nodes) {
    let res = 0
    function _count(ns, res) {
      if (ns instanceof Array && ns.length) {
        for (let i = 0; i <= nodes.length - 1; i++) {
          res++
          res = res + _count(ns[i]?.childNodes, res)
          console.log(res)
        }
        return res
      } else return 0
    }
    return _count(nodes, res)
  }
  set model(value) {
    let bundle = this
    if (!(value instanceof Object)) throw new Error('Wrong value parameter')
    if (!bundle?.libs) throw new Error('Components library not defined')
    if (!(value?.nodes instanceof Array)) throw new Error('Wrong model structure')
    if (typeof value?.autoIncrement == "number") bundle.autoIncrement = value?.autoIncrement 
    else { 
      bundle.autoIncrement = bundle.countOfNodesTree(value?.nodes)
    }

    bundle.clear()
    addSub(bundle, value.nodes)

    function addSub(parent, nodes) {
      nodes.forEach((it) => {
        let TypeClass = bundle.libs.getClass(it.type)
        if (TypeClass != null) {
          let node = new TypeClass()
          if (node) {
            parent.addNode(
              node,
              it.parameters,
              new VFrame(it.frame.x, it.frame.y, it.frame.width, it.frame.height)
            )
            if (node instanceof UIChartGroup) {
              if (it.nodes) addSub(node, it.nodes)
            }
          }
        }
      })
    }
  }
  get flatChartNodes() {
    let bundle = this
    function _flat(parent) {
      let res = []
      parent.childNodes.forEach(it => {
        res.push(it)
        if (it instanceof UIChartGroup) res = res.concat(_flat(it))
      })
      return res
    }
    return _flat(bundle)
  }
  get modelInfo() {
    let bundle = this
    function _flat(parent) {
      let res = []
      parent.childNodes.forEach(it => {
        res.push({
          parent: parent.id || 'root',
          type: it.type,
          parameters: it.parameters
        })
        if (it instanceof UIChartGroup) { 
          res = res.concat(_flat(it))
        }
      })
      return res
    }
    return _flat(bundle)  //data
  }
  _relativePointOfEvent(event){
    let bundle = this
    if (!(bundle.element && typeof bundle.element.pointOfEvent == "function")) throw new Error("Root element is crashed")

    let point = bundle.element.pointOfEvent(event)
    point.x /= bundle.scale
    point.y /= bundle.scale
    return point
  }
  zoom(size){
    this.element.zoom(size)
  }
  zoomIn(){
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
    this.childNodes = []
  }
  addNode(node, params, frame) {
    let bundle = this
    let chartFrame = bundle.element.getBoundingClientRect()
    node.setParameter("name", node.type + "_" + (bundle.childNodes.length + 1))

    if (frame instanceof VFrame) {
      node.frame = VFrame.from(frame)
    } else {
      node.frame = new VFrame(chartFrame.width/2, chartFrame.height/2, 0,0)
    } 
    if (params instanceof Object) node.parameters = params 
    
    bundle.element.addSubview(node)
    
    node.element.addEventListener("mouseenter", e => {
      node.focus() 
    })

    node.element.addEventListener("mouseleave", e => {
      if (node != bundle.currentNode){
        node.unfocus()
      }
    })

    // node.element.addEventListener("mouseenter", e => {
    //     node.element.classList.add("focus")
    //   })

    //   node.element.addEventListener("mouseleave", e => {
    //     if (node != bundle.currentNode){
    //     node.element.classList.remove("focus")
    //   }
    //   })
    ////////+++++++++++++
    node.element.addEventListener("mousedown", e => {
      bundle.element.querySelectorAll(".chart-node.focus").forEach(it => { 
        if(it != node.element) it.classList.remove("focus") 
      })
    })
    /////////+++++++

    node.element.addEventListener("click", e => {
      node.element.classList.add("focus")
      bundle.currentNode = node
      bundle.emit("select", node)
      })

    node.on("event", data => {
      bundle.emit("event", data)
    })

    bundle.childNodes.push(node)
  }
  nodeSelectorAt(name) {
    let bundle = this
    return bundle.flatChartNodes.filter((it) => it.name == name)
  }
  getNode(id) {
    let bundle = this
    let res = bundle.flatChartNodes.filter((it) => it.id == id)
    return res.length ? res[0] : null
  }
  publish(obj) {
    let bundle = this
    if (typeof obj == "string") {
      let nodes = this.nodeSelectorAt(obj)
      console.log("PUBLISH", obj, nodes, arguments[1], arguments[2])
      
      nodes.forEach(it => { it.setParameter(arguments[1], arguments[2]) })
    } else if (obj instanceof Array) {
      obj.forEach(it => {
        bundle.publish(it.node, it.parameter, it.value)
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
}