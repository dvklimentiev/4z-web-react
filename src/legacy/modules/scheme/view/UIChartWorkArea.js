import UIView from 'UIKit/View'
import VFrame from '../model/VFrame.js'
import VPath from '../model/VPath.js'
import UIChartElementsListView from './ElementsMenu/UIChartElementsListView.js'
import UIPictureTools from './PictureTools/UIPictureTools.js'
import UIChartEditorView from './Editor/UIChartEditorView.js'
import UIChartConsole from './Console/UIChartConsole.js'
import UIChartNode from './Elements/UIChartNode.js'
import Preferences from 'Lib/preferences/index.js'
import UIChartNodeSettingForm from './Editor/UIChartNodeSettingForm.js'
import UIElementsSVGLibraly from './ElementsSVGLibraly'

export default class UIChartWorkArea extends UIView {
  constructor(setting) {
    super()
    let bundle = this

    bundle.storage = null
    bundle.element = new ElementForm(setting)

    function ElementForm(setting) {
      //Экземпляры классов
      const elementsLibMenu = new UIChartElementsListView(
        setting.elementsLib,
        Preferences.G_LOC
      )
      const pictureTools = new UIPictureTools(setting.toolsLib, Preferences.G_LOC)
      const chartEditor = new UIChartEditorView()
      const chartConsole = new UIChartConsole()

      let element = document.createElement('div')
      element.classList.add('chart-viewer--work-area')

      let holderTools = document.createElement('div')
      holderTools.classList.add('pictire-tools--holder')

      let wrapEditor = document.createElement('div')
      wrapEditor.classList.add('editor-wrap')

      // Левая панель редактора
      let leftlAreaEditor = document.createElement('div')
      leftlAreaEditor.classList.add('area--editor-left')

      //Окно редактора свойств
      let rightAreaEditor = document.createElement('div')
      rightAreaEditor.classList.add('area--editor-right')

      //Центральная панель редактора
      let centerAreaEditor = document.createElement('div')
      centerAreaEditor.classList.add('area--editor-center')

      //Окно редактора
      let chartHolder = document.createElement('div')
      chartHolder.classList.add('chart-editor--holder')

      let consoleArea = document.createElement('div')
      consoleArea.classList.add('editor-console--holder')

      element.appendChild(holderTools)
      element.appendChild(wrapEditor)

      wrapEditor.appendChild(leftlAreaEditor)
      wrapEditor.appendChild(centerAreaEditor)
      wrapEditor.appendChild(rightAreaEditor)

      holderTools.appendChild(pictureTools.element)

      centerAreaEditor.appendChild(chartHolder)
      centerAreaEditor.appendChild(consoleArea)
      leftlAreaEditor.appendChild(elementsLibMenu.element)

      chartHolder.appendChild(chartEditor.element)
      consoleArea.appendChild(chartConsole.element)

      chartEditor.on('select', (node) => {
        handlerSelectChartNode(node)
      })
      chartEditor.on('beforeRemove', (node) => {
        handlerBeforRemoveChartNode(node)
      })
      chartEditor.on('event', (e) => {
        if (!chartConsole.value)
          chartConsole.value = 'EVENT: ' + JSON.stringify(e)
        else chartConsole.value += '\nEVENT: ' + JSON.stringify(e)
      })
      chartHolder.addEventListener('mousedown', (e) => {
        if (chartEditor.element.compareDocumentPosition(e.target) !== 20) {
          //++++ переделать, обратившись к массиву nodes
          console.log('>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>')
          chartHolder
            .querySelectorAll('.chart-node-holder.select')
            .forEach((it) => {
              it.classList.remove('select')
            })
          chartEditor.currentNode = null
        }
      })
      elementsLibMenu.on('select', (data) => {
        ////////////////////////////////////// govno
        let elementsLib = setting.elementsLib
        let sectionName = Object.keys(elementsLib)[data[0]]
        if (sectionName) {
          let item = elementsLib[sectionName][data[1]]
          let node = new item.class(item.name)
          chartEditor.addNode(node, null, null)
        }
        /////////////////////////////////
      })
      pictureTools.on('select', (e) => {
        switch (true) {
          case e.path.row == 0 && e.path.pos == 0: //save
            save()
            break
          // case (e.path.row == 0 && e.path.pos == 1): //open
          //   console.log("LOAD")
          //   load()
          // break
          case e.path.row == 0 && e.path.pos == 1: //clean
            chartEditor.clear()
            break
          case e.path.row == 0 && e.path.pos == 2: //console
            consoleArea.classList.toggle('__visible')
            break
          case e.path.row == 1 && e.path.pos == 0: //zoom iN
            chartEditor.zoomIn()
            //itZoom.value = Math.round(chartEditor.scale * 100) + '%'
            pictureTools.publish(
              new VPath(1, 1),
              Math.round(chartEditor.scale * 100) + '%'
            )
            break
          case e.path.row == 1 && e.path.pos == 2: //zoom Out
            chartEditor.zoomOut()
            pictureTools.publish(
              new VPath(1, 1),
              Math.round(chartEditor.scale * 100) + '%'
            )
            //itZoom.value = Math.round(chartEditor.scale * 100) + '%'
            break
          case e.path.row == 2 && e.path.pos == 0: //data source
            configDataSource()
            break
          case e.path.row == 2 && e.path.pos == 1: //data source
            exportData()
            break
          //openViewer(chartEditor.model)
        }
      })
      chartConsole.on('enter', (node) => {
        chartEditor.highlight(node.parameters.name.value)
      })
      chartConsole.on('leave', (node) => {
        chartEditor.unhighlight(node.parameters.name.value)
      })
      chartConsole.on('select', (node) => {
        chartEditor.select(node.parameters.name.value)
      })
      chartConsole.on('command', (data) => {
        let state = execCommand(data)

        function execCommand(data) {
          let arr = data.split(' ')
          let state = false

          switch (arr[0]) {
            case 'publish':
              let _val =
                data.inQuotes() && data.inQuotes()[0]
                  ? data.inQuotes()[0]
                  : arr[3]
                  ? arr[3]
                  : null
              publish(arr[1], arr[2], _val)
              state = true
              break
            case 'select':
              select(arr[1])
              state = true
              break
            case 'load':
              load()
              state = true
              break
            case 'save':
              save()
              state = true
              break
            case 'info':
              let _info = info()
              state = true
              _info.forEach((it) => {
                chartConsole.link('link', it, true)
                let arr = [['name', 'caption', 'type', 'value']]
                Object.keys(it.parameters).forEach((key) => {
                  arr.push([
                    key,
                    it.parameters[key].caption,
                    it.parameters[key].type,
                    it.parameters[key].value,
                  ])
                })
                chartConsole.table(arr)
              })
              break
            case 'list':
              let _list = info()
              state = true
              _list.forEach((it) => {
                chartConsole.link('link', it, true)
              })
              break
            case 'clear':
              clear()
              break
            default:
              break
          }
          return state
        }
      })
      function hideSettingForm() {
        rightAreaEditor.clear()
      }
      function handlerBeforRemoveChartNode(node) {
        hideSettingForm()
      }
      function handlerSelectChartNode(node) {
        if (node instanceof UIChartNode) {
          //console.log("Node SELECT", node)
          hideSettingForm()
          const settingsForm = new UIChartNodeSettingForm(null, Preferences.G_LOC)
          rightAreaEditor.appendChild(settingsForm.element)

          let nodeFrame = chartEditor.getFrame(node.element)
          //console.log(node.text)
          settingsForm.configure(node)
          settingsForm.frame = nodeFrame
          settingsForm.show()

          settingsForm.on('update', (data) => {
            handleUpdateSettingsForm(data)
          })

          settingsForm.on('submit', (data) => {
            handleUpdateSettingsForm(data)
          })

          function handleUpdateSettingsForm(data) {
            let currentNode = chartEditor.currentNode
            if (node) {
              try {
                //node.text = data.text
              } catch (e) {}
              //node.name = data.name
              if (data && data.frame) {
                node.frame = new VFrame(
                  data.frame.x,
                  data.frame.y,
                  data.frame.width,
                  data.frame.height
                )
              }

              if (data && data.parameters) {
                Object.keys(data.parameters).forEach((key, index, arr) => {
                  let value = data.parameters[key]
                  try {
                    node.setParameter(key, value)
                  } catch (e) {
                    console.error(e)
                  }
                })
              }
            }
          }
        }
      }
      function save() {
        bundle.emit('save', chartEditor.model)
      }
      function info() {
        return chartEditor.modelInfo
      }
      function load() {
        bundle.emit('load', chartEditor.model)
      }
      function clear() {
        chartEditor.clear()
      }
      function publish(obj) {
        if (typeof obj == 'string') {
          return chartEditor.publish(obj, arguments[1], arguments[2])
        } else if (obj instanceof Array) {
          return chartEditor.publish(obj)
        }
      }
      function select(name) {
        return chartEditor.select(name)
      }
      function configDataSource() {
        bundle.emit('datasource', chartEditor.currentNode)
      }
      function exportData() {
        bundle.emit('export', null)
      }
      function getParentsChain(element, result) {
        if (result == undefined) result = []
        if (
          (element instanceof HTMLElement || element instanceof SVGElement) &&
          element.parentNode
        ) {
          result.push(element.parentNode)
          getParentsChain(element.parentNode, result)
        } else {
          return result
        }
      }
      function getWindowSize() {
        let isSpecified = isSpecifiedDoctype()
        let vW = isSpecified
          ? document.documentElement.clientWidth
          : window.innerWidth || document.documentElement.clientWidth
        let vH = isSpecified
          ? document.documentElement.clientHeight
          : window.innerHeight || document.documentElement.clientHeight
        return { vW, vH }
      }
      function isSpecifiedDoctype() {
        let doctypeName =
          document.doctype instanceof DocumentType
            ? document.doctype.name
            : null
        return doctypeName == 'html'
      }

      element.loadModel = (chartModel) => {
        chartEditor.clear()
        if (!(chartModel instanceof Object)) return
        try {
          let elementsLib = setting.elementsLib
          if (!(chartModel.nodes instanceof Array))
            throw Error('Wrong model structure')
          chartModel.nodes.forEach((it) => {
            let node = null

            let lib = Object.keys(elementsLib)
              .reduce((res, key) => {
                return res.concat(elementsLib[key])
              }, [])
              .filter((a) => a.name == it.type)
            if (lib[0]) {
              node = new lib[0].class()
              if (node)
                chartEditor.addNode(
                  node,
                  it.parameters,
                  new VFrame(
                    it.frame.x,
                    it.frame.y,
                    it.frame.width,
                    it.frame.height
                  )
                )
            }
          })
        } catch (err) {
          console.error(err)
        }
      }
      element.getModel = () => {
        return chartEditor.model
      }
      chartHolder.appendChild(UIElementsSVGLibraly.build())
      return element
    }
  }
  load(data) {
    let bundle = this
    bundle.element.loadModel(data)
  }
  get model() {
    let bundle = this
    return bundle.element.getModel()
  }
}
