import UIView from 'UIKit/View'
import UIChartViewerView from './Viewer/UIChartViewerView.js'
import VFrame from '../model/VFrame.js'

export default class UISchemeDetailViewerView extends UIView {
  constructor(lib) {
    super()
    let bundle = this

    bundle.elementsLib = lib instanceof Object ? lib : null
    bundle.element = createElement()

    function createElement() {
      let element = document.createElement('div')
      element.classList.add('watch__object-feed')
      //element.appendChild(UIElementsSVGLibraly.build())

      let schemeViewer = new UIChartViewerView(bundle.elementsLib)
      schemeViewer.on('event', (e) => {
        bundle.emit('event', e)
      })

      element.appendChild(schemeViewer.element)

      element.clear = () => {
        schemeViewer.clear()
      }

      element.addNode = (node, params, frame) => {
        schemeViewer.addNode(node, params, frame)
      }
      element.loadModel = (model) => {
        schemeViewer.model = model
      }
      element.publish = (obj) => {
        if (typeof obj == 'string') {
          return schemeViewer.publish(obj, arguments[1], arguments[2])
        } else if (obj instanceof Array) {
          return schemeViewer.publish(obj)
        }
      }
      element.zoom = (size) => {
        schemeViewer.zoom(size)
      }
      return element
    }
  }
  clear() {
    this.element.clear()
  }
  addNode(node, params, frame) {
    this.element.addNode(node, params, frame)
  }
  load(model) {
    let bundle = this
    bundle.clear()
    if (model != null) bundle.element.loadModel(model)
  }
  publish(obj) {
    let bundle = this
    if (typeof obj == 'string') {
      return bundle.element.publish(obj, arguments[1], arguments[2])
    } else if (obj instanceof Array) {
      return bundle.element.publish(obj)
    }
  }
  zoom(s) {
    if (typeof s == 'number') {
      let bundle = this
      bundle.element.zoom(s)
    }
  }
}
