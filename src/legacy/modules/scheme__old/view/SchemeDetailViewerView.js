import UIView from 'UIKit/View'
import UIChartViewerView from './Viewer/UIChartViewerView.js'
import VFrame from '../model/VFrame.js'

export default class UISchemeDetailViewerView extends UIView {
  constructor(lib) {
    super()
    let bound = this
    bound.element = createElement()
    bound.elementsLib = lib instanceof Object ? lib : null

    function createElement() {
      let element = document.createElement('div')
      element.classList.add('watch__object-feed')
      //element.appendChild(UIElementsSVGLibraly.build())

      let loader = document.createElement('div')
      loader.classList.add('scheme-loader')

      let loaderImg = document.createElement('img')
      loaderImg.src = './img/general/loader.svg'
      loaderImg.alt = ''

      loader.appendChild(loaderImg)
      element.appendChild(loader)

      let chartEditor = new UIChartViewerView()
      chartEditor.on('event', (e) => {
        bound.emit('event', e)
      })
      
      element.appendChild(chartEditor.element)

      element.loading = (state) => {
        if (state) loader.classList.add('__visible')
        else loader.classList.remove('__visible')
      }

      element.clear = () => {
        chartEditor.clear()
      }

      element.addNode = (node, params, frame) => {
        chartEditor.addNode(node, params, frame)
      }
      element.publish = (obj) => {
        if (typeof obj == 'string') {
          return chartEditor.publish(obj, arguments[1], arguments[2])
        } else if (obj instanceof Array) {
          return chartEditor.publish(obj)
        }
      }
      return element
    }
  }
  clear() {
    this.element.clear()
  }
  loading(state) {
    this.element.loading(state)
  }

  addNode(node, params, frame) {
    this.element.addNode(node, params, frame)
  }
  load(model) {
    let bound = this
    bound.clear()

    if (!(bound.elementsLib instanceof Object)) return
    if (!(model instanceof Object)) return

    let elementsLib = bound.elementsLib
    if ('nodes' in model)
      model.nodes.forEach((it) => {
        let node = null
        let lib = Object.keys(elementsLib)
          .reduce((res, key) => {
            return res.concat(elementsLib[key])
          }, [])
          .filter((a) => a.name == it.type)
        if (lib[0]) {
          node = new lib[0].class()
          if (node)
            bound.addNode(
              node,
              it.parameters,
              new VFrame(
                it.frame.x,
                it.frame.y,
                it.frame.width,
                it.frame.height,
              ),
            )
        }
      })
    //} catch (err) {
    //  console.error(err)
    //}
  }
  publish(obj) {
    let bound = this
    if (typeof obj == 'string') {
      return bound.element.publish(obj, arguments[1], arguments[2])
    } else if (obj instanceof Array) {
      return bound.element.publish(obj)
    }
  }
}
