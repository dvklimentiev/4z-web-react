import UIView from "UIKit/View"
import VFrame from "../../model/VFrame.js"
import '../main.scss'
import './viewer.scss'

export default class UIChartViewerView extends UIView {
  constructor() {
    super() 
    
    let bound = this

    bound.chartNodes = []
    bound.currentNode = null
    bound.scale = 1.0

    bound.element = new ElementForm()

    function ElementForm(){
      let currentElement = null
    
      let element = document.createElement("div")
      element.classList.add("chart-viewer")
      
      function getElementFrame(element) {
        let box = element.getBoundingClientRect();
        let y = element.offsetTop
        let x = element.offsetLeft
        return new VFrame(x, y, box.width/bound.scale, box.height/bound.scale)
      }

      element.zoom = (size)=>{
        element.style.transform = `scale(${size})`
      }

      element.getFrame = function(el) {
        return getElementFrame(el)
      }
      return element
    }
  }
  getFrame(element) {
    let bound = this
    return bound.element.getFrame(element)
  }
  zoom(size){
    this.element.zoom(size)
  }
  zoomIn(){
    let bound = this
    if (bound.scale < 3.0) bound.scale += 0.1
    this.zoom(bound.scale)
    textZoom.value = Math.round(bound.scale * 100) + '%' 
  }
  zoomOut(){
    let bound = this
    if (bound.scale > 0.4) bound.scale -= 0.1
    this.zoom(bound.scale)
    textZoom.value = Math.round(bound.scale * 100) + '%'
  }
  clear() {
    this.element.clear()
    this.chartNodes = []
  }
  addNode(node, params, frame){
    let bound = this
    let chartFrame = bound.element.getBoundingClientRect()
    node.setParameter("name", node.type + "_" + (bound.chartNodes.length + 1))

    if (frame instanceof VFrame) {
      node.frame = frame
    } else {
      node.frame = new VFrame(chartFrame.width/2, chartFrame.height/2, 0,0)
    } 
    if (params instanceof Object) node.parameters = params 
    
    bound.element.appendChild(node.element)
    
    
    node.element.addEventListener("mouseenter", e => {
      node.focus() 
    })

    node.element.addEventListener("mouseleave", e => {
      if (node != bound.currentNode){
        node.unfocus()
      }
    })

    // node.element.addEventListener("mouseenter", e => {
    //     node.element.classList.add("focus")
    //   })

    //   node.element.addEventListener("mouseleave", e => {
    //     if (node != bound.currentNode){
    //     node.element.classList.remove("focus")
    //   }
    //   })
////////+++++++++++++
    node.element.addEventListener("mousedown", e => {
      bound.element.querySelectorAll(".chart-node-holder.focus").forEach(it => { 
        if(it != node.element) it.classList.remove("focus") 
      })
    })
/////////+++++++

    node.element.addEventListener("click", e => {
      node.element.classList.add("focus")
      bound.currentNode = node
      bound.emit("select", node)
      })

    node.on("event", data => {
      bound.emit("event", data)
    })

    bound.chartNodes.push(node)
  }
  nodeSelectorAt(name) {
    let bound = this
    return bound.chartNodes.filter((it) => it.name == name);
  }
  publish(obj) {
    let bound = this
    if (typeof obj == "string") {
      let nodes = this.nodeSelectorAt(obj)
      nodes.forEach(it=>{ it.setParameter(arguments[1], arguments[2])})
    } else if (obj instanceof Array){
      obj.forEach(it=>{
        //node or name
        bound.publish(it.node, it.parameter, it.value)
      })
    }
  }
  highlight(name) {
    let nodes = this.nodeSelectorAt(name)
    nodes.forEach(it=>{ it.highlight() })
  }
  unhighlight(name) {
    let nodes = this.nodeSelectorAt(name)
    nodes.forEach(it=>{ it.unhighlight() })
  }
  select(name){
    //Выбор возмое только для одного элемента
    let nodes = this.nodeSelectorAt(name)
    if (nodes[0]) nodes[0].select()
  }
  get model() {
    let bound = this
    let model = {nodes:[]}
  
    bound.chartNodes.forEach(it => {
      let itemFrame = bound.getFrame(it.element)
      model.nodes.push({
        type: it.type,
        frame: itemFrame,
        parameters: it.parameters
      })
    })
    return model
  }
  get modelInfo() {
    let bound = this
    let data = []
  
    bound.chartNodes.forEach(it => {
      data.push({
        type: it.type,
        parameters: it.parameters
      })
    })
   
    return data
  }
}