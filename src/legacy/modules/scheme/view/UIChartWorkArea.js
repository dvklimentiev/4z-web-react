import UIView from 'UIKit/View'
import VFrame from '../model/VFrame.js'
import VPath from '../model/VPath.js'
import VAlignDirection from '../model/VAlignDirection.js'
import VDistributeDirection from '../model/VDistributeDirection.js'
import VCommand from '../model/commands/VCommand.js'
import VCommandTypes from '../model/commands/VCommandTypes.js'

import UIChartElementsListView from './ElementsMenu/UIChartElementsListView.js'
import UIPictureTools from './PictureTools/UIPictureTools.js'
import UISchemesEditorView from './Editor/UISchemesEditorView.js'
import UIChartConsole from './Console/UIChartConsole.js'
import UIChartNode from './Elements/UIChartNode.js'
import Preferences from 'Lib/preferences/index.js'
import UIChartNodeSettingForm from './Editor/UIChartNodeSettingForm.js'
import UIElementsSVGLibraly from './ElementsSVGLibraly'
import UIStatusBar from './EditorStatusBar/UIStatusBar.js'
import UIStatusBarItem from './EditorStatusBar/UIStatusBarItem.js'

export default class UIChartWorkArea extends UIView {
  constructor(setting, { onPickImage } = {}) {
    super()
    let bundle = this

    bundle.storage = null
    bundle.isEditorFocus = false
    bundle.element = new ElementForm(setting)

    function ElementForm(setting) {
      //Экземпляры классов
      const elementsLibMenu = new UIChartElementsListView(
        setting.elementsLib,
        Preferences.G_LOC,
      )
      const pictureTools = new UIPictureTools(
        setting.toolsLib,
        Preferences.G_LOC,
      )
      const schemesEditor = new UISchemesEditorView(setting.elementsLib)
      const chartConsole = new UIChartConsole()
      const statusBar = new UIStatusBar()

      let statusBarItemY = statusBar.addSubView(new UIStatusBarItem('y:'))
      statusBarItemY.width = 45
      let statusBarItemX = statusBar.addSubView(new UIStatusBarItem('x:'))
      statusBarItemX.width = 45
      let statusBarItemKey = statusBar.addSubView(new UIStatusBarItem('key:'))
      statusBarItemKey.width = 80
      let statusBarItemCommand = statusBar.addSubView(
        new UIStatusBarItem('cmd:'),
      )
      statusBarItemCommand.width = 120

      let element = document.createElement('div')
      element.classList.add('schematic-space--work-area')

      let holderTools = document.createElement('div')
      holderTools.classList.add('pictire-tools--holder')

      let holderStatusBar = document.createElement('div')
      holderStatusBar.classList.add('pictire-status--holder')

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
      element.appendChild(holderStatusBar)

      wrapEditor.appendChild(leftlAreaEditor)
      wrapEditor.appendChild(centerAreaEditor)
      wrapEditor.appendChild(rightAreaEditor)

      holderTools.appendChild(pictureTools.element)
      holderStatusBar.appendChild(statusBar.element)

      centerAreaEditor.appendChild(chartHolder)
      centerAreaEditor.appendChild(consoleArea)
      leftlAreaEditor.appendChild(elementsLibMenu.element)

      chartHolder.appendChild(schemesEditor.element)
      consoleArea.appendChild(chartConsole.element)

      schemesEditor.on('select', (nodes) => {
        handlerSelectChartNode(nodes)
      })
      schemesEditor.on('beforeRemove', (node) => {
        handlerBeforRemoveChartNode(node)
      })
      schemesEditor.on('event', (e) => {
        if (!chartConsole.value)
          chartConsole.value = 'EVENT: ' + JSON.stringify(e)
        else chartConsole.value += '\nEVENT: ' + JSON.stringify(e)
      })
      schemesEditor.on('mouseMove', (e) => {
        statusBar.publish(1, e.point.x)
        statusBar.publish(0, e.point.y)
      })
      schemesEditor.on('mouseLeave', (e) => {
        statusBar.publish(1, '')
        statusBar.publish(0, '')
      })
      chartHolder.addEventListener('mousedown', (e) => {
        if (schemesEditor.element.compareDocumentPosition(e.target) !== 20) {
          chartHolder.querySelectorAll('.chart-node.select').forEach((it) => {
            it.classList.remove('select')
          })
          schemesEditor.currentNode = null
        }
      })
      elementsLibMenu.on('select', (data) => {
        ////////////////////////////////////// govno
        let elementsLib = setting.elementsLib
        let sectionName = Object.keys(elementsLib)[data[0]]
        if (sectionName) {
          let item = elementsLib[sectionName][data[1]]
          let node = new item.class(item.name)

          let command = new VCommand(VCommandTypes.COMMAND_ADD)
          command.begin([node], null)
          command = schemesEditor.exec(command)

          chartConsole.log('command', command.toString(), command.isCommitted)
        }
        ////////////////////////////////////////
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
            schemesEditor.clear()
            break
          case e.path.row == 0 && e.path.pos == 2: //UNDO
            {
              let history = schemesEditor.history
              console.log(history)
              let item = history.slip()
              if (item) {
                schemesEditor.executor.rollback(item)
                syncImageSourceField()
              }
            }
            break
          case e.path.row == 0 && e.path.pos == 3: //REDO
            {
              let history = schemesEditor.history
              console.log(history)
              let item = history.next()
              if (item?.command) {
                schemesEditor.executor.execute(item.command)
                syncImageSourceField()
              }
            }
            break
          case e.path.row == 0 && e.path.pos == 4: //COPY
            if (
              schemesEditor.selectedNodes instanceof Array &&
              schemesEditor.selectedNodes.length
            )
              schemesEditor.copy(schemesEditor.selectedNodes)
            console.log('COPY')
            break
          case e.path.row == 0 && e.path.pos == 5: //PASTE
            schemesEditor.paste()
            console.log('PASTE')
            break
          case e.path.row == 0 && e.path.pos == 6: //REMOVE
            if (
              schemesEditor.selectedNodes instanceof Array &&
              schemesEditor.selectedNodes.length
            )
              schemesEditor.removeNodes(schemesEditor.selectedNodes)
            console.log('REMOVE')
            break
          case e.path.row == 0 && e.path.pos == 7: //console
            consoleArea.classList.toggle('__visible')
            break
          case e.path.row == 1 && e.path.pos == 0: //zoom iN
            schemesEditor.zoomIn()
            pictureTools.publish(
              new VPath(1, 1),
              Math.round(schemesEditor.scale * 100) + '%',
            )
            break
          case e.path.row == 1 && e.path.pos == 2: //zoom Out
            schemesEditor.zoomOut()
            pictureTools.publish(
              new VPath(1, 1),
              Math.round(schemesEditor.scale * 100) + '%',
            )
            //itZoom.value = Math.round(schemesEditor.scale * 100) + '%'
            break
          case e.path.row == 2 && e.path.pos == 0: //data source
            configDataSource()
            break
          case e.path.row == 2 && e.path.pos == 1: //data source
            {
              exportData()
            }
            break
          case e.path.row == 3 && e.path.pos == 0: //align-left //UNDO!
            {
              let command = new VCommand(VCommandTypes.COMMAND_ALIGN)
              command.begin(
                schemesEditor.selectedNodes,
                VAlignDirection.DIRECTION_LEFT,
              )
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
          case e.path.row == 3 && e.path.pos == 1: //align-top
            {
              let command = new VCommand(VCommandTypes.COMMAND_ALIGN)
              command.begin(
                schemesEditor.selectedNodes,
                VAlignDirection.DIRECTION_TOP,
              )
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
          case e.path.row == 3 && e.path.pos == 2: //align-right
            {
              let command = new VCommand(VCommandTypes.COMMAND_ALIGN)
              command.begin(
                schemesEditor.selectedNodes,
                VAlignDirection.DIRECTION_RIGHT,
              )
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
          case e.path.row == 3 && e.path.pos == 3: //align-top
            {
              let command = new VCommand(VCommandTypes.COMMAND_ALIGN)
              command.begin(
                schemesEditor.selectedNodes,
                VAlignDirection.DIRECTION_BOTTOM,
              )
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
          case e.path.row == 3 && e.path.pos == 4: //align-vertical
            {
              let command = new VCommand(VCommandTypes.COMMAND_ALIGN)
              command.begin(
                schemesEditor.selectedNodes,
                VAlignDirection.DIRECTION_VERTICAL,
              )
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
          case e.path.row == 3 && e.path.pos == 5: //align-vertical
            {
              let command = new VCommand(VCommandTypes.COMMAND_ALIGN)
              command.begin(
                schemesEditor.selectedNodes,
                VAlignDirection.DIRECTION_HORIZONTAL,
              )
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
          case e.path.row == 3 && e.path.pos == 6: //distribute-horizontal
            {
              let command = new VCommand(VCommandTypes.COMMAND_DISTRIBUTE)
              command.begin(
                schemesEditor.selectedNodes,
                VDistributeDirection.DIRECTION_HORIZONTAL,
              )
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
          case e.path.row == 3 && e.path.pos == 7: //distribute-vertical
            {
              let command = new VCommand(VCommandTypes.COMMAND_DISTRIBUTE)
              command.begin(
                schemesEditor.selectedNodes,
                VDistributeDirection.DIRECTION_VERTICAL,
              )
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
          case e.path.row == 4 && e.path.pos == 0: //group
            {
              //schemesEditor.group(schemesEditor.selectedNodes)

              let command = new VCommand(VCommandTypes.COMMAND_GROUP)
              command.begin(schemesEditor.selectedNodes, null)
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
          case e.path.row == 4 && e.path.pos == 1: //ungroup
            {
              //schemesEditor.ungroup(schemesEditor.selectedNodes)
              let command = new VCommand(VCommandTypes.COMMAND_UNGROUP)
              command.begin(schemesEditor.selectedNodes, null)
              command = schemesEditor.exec(command)

              chartConsole.log(
                'command',
                command.toString(),
                command.isCommitted,
              )
            }
            break
        }
      })
      document.addEventListener('keydown', (e) => {
        if (!bundle.isEditorFocus) return
        switch (e.code) {
          case 'Escape':
            statusBar.publish(2, 'Esc', 500)
            schemesEditor.unselectAll()
            e.preventDefault()
            break
          case 'Delete':
            //UIToast.showShortCenter('Delete')
            statusBar.publish(2, 'Del', 500)
            if (
              schemesEditor.selectedNodes instanceof Array &&
              schemesEditor.selectedNodes.length
            )
              schemesEditor.removeNodes(schemesEditor.selectedNodes)
            e.preventDefault()
            break
          case 'KeyC':
            if (e.ctrlKey) {
              statusBar.publish(2, 'Ctrl+C', 500)
              if (
                schemesEditor.selectedNodes instanceof Array &&
                schemesEditor.selectedNodes.length
              )
                schemesEditor.copy(schemesEditor.selectedNodes)
              e.preventDefault()
            }
            break
          case 'KeyV':
            if (e.ctrlKey) {
              statusBar.publish(2, 'Ctrl+V', 500)
              schemesEditor.paste()
              e.preventDefault()
            }
            break
          case 'KeyX':
            if (e.ctrlKey) {
              statusBar.publish(2, 'Ctrl+X', 500)
              e.preventDefault()
            }
            break
          case 'KeyB':
            if (e.ctrlKey) {
              statusBar.publish(2, 'Ctrl+B', 500)
              e.preventDefault()
            }
            break
          case 'KeyX':
            if (e.ctrlKey) {
              statusBar.publish(2, 'Ctrl+X', 500)
              e.preventDefault()
            }
            break
          case 'KeyI':
            if (e.ctrlKey) {
              statusBar.publish(2, 'Ctrl+I', 500)
            }
            break
          case 'ArrowUp':
            statusBar.publish(2, 'Up', 500)
            e.preventDefault()
            break
          case 'ArrowDown':
            statusBar.publish(2, 'Down', 500)
            e.preventDefault()
            break
          case 'ArrowLeft':
            statusBar.publish(2, 'Left', 500)
            e.preventDefault()
            break
          case 'ArrowRight':
            statusBar.publish(2, 'Right', 500)
            e.preventDefault()
            break
          default:
            break
        }
      })
      chartConsole.on('enter', (node) => {
        schemesEditor.highlight(node.parameters.name.value)
      })
      chartConsole.on('leave', (node) => {
        schemesEditor.unhighlight(node.parameters.name.value)
      })
      chartConsole.on('select', (node) => {
        schemesEditor.select(node.parameters.name.value)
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
      function syncImageSourceField() {
        const node = schemesEditor.selectedNodes[0]
        const input = rightAreaEditor.querySelector('input[name="srcImage"]')

        if (node?.type === 'Image' && input) {
          input.value = node.getParameter('srcImage')
        }
      }
      function handlerSelectChartNode(nodes) {
        if (!(nodes instanceof Array))
          throw new Error("Invalid type of parameter 'nodes'")
        if (!(nodes[0] instanceof UIChartNode))
          throw new Error('Invalid type of element nodes Array')

        let node = nodes[0]
        hideSettingForm()
        const settingsForm = new UIChartNodeSettingForm(
          null,
          Preferences.G_LOC,
          onPickImage ? requestImage : undefined,
        )

        function requestImage() {
          onPickImage((url) => {
            if (
              !settingsForm.element.isConnected ||
              !node.element.isConnected ||
              schemesEditor.selectedNodes[0] !== node
            ) {
              return false
            }

            if (node.getParameter('srcImage') === url) return true

            const command = new VCommand(VCommandTypes.COMMAND_PARAMETER_SET)
            command.begin([node], { srcImage: url })

            const result = schemesEditor.exec(command)
            if (!result.isCommitted) return false

            settingsForm.element.elements.namedItem('srcImage').value = url
            return true
          })
        }
        rightAreaEditor.appendChild(settingsForm.element)

        let nodeFrame = VFrame.from(node.frame)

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
          if (node) {
            try {
              //node.text = data.text
            } catch (e) {}
            //node.name = data.name
            if (data && data.frame) {
              let command = new VCommand(VCommandTypes.COMMAND_FRAME_SET)
              command.begin([node], data.frame)
              command = schemesEditor.exec(command)
            }

            if (data && data.parameters) {
              let command = new VCommand(VCommandTypes.COMMAND_PARAMETER_SET)
              command.begin([node], data.parameters)
              console.log('COMMAND_PARAMETER_SET=', command, data.parameters)

              command = schemesEditor.exec(command)
            }
          }
        }
      }
      function save() {
        bundle.emit('save', schemesEditor.model)
        statusBar.publish(3, 'save', 1000)
      }
      function info() {
        return schemesEditor.modelInfo
      }
      function load() {
        bundle.emit('load', schemesEditor.model)
        statusBar.publish(3, 'load', 1000)
      }
      function clear() {
        schemesEditor.clear()
        statusBar.publish(3, 'clear', 1000)
      }
      function publish(obj) {
        if (typeof obj == 'string') {
          return schemesEditor.publish(obj, arguments[1], arguments[2])
        } else if (obj instanceof Array) {
          return schemesEditor.publish(obj)
        }
      }
      function select(name) {
        return schemesEditor.select(name)
      }
      function configDataSource() {
        bundle.emit('datasource', schemesEditor.selectedNodes[0])
      }
      function exportData() {
        bundle.emit('export', null)
        statusBar.publish(3, 'export', 1000)
      }
      function focus() {
        bundle.isEditorFocus = true
      }
      function blur() {
        bundle.isEditorFocus = false
      }
      element.onclick = (e) => {
        if (
          schemesEditor.element !== e.target &&
          schemesEditor.element.compareDocumentPosition(e.target) !== 0 &&
          schemesEditor.element.compareDocumentPosition(e.target) !== 20
        ) {
          blur()
        } else {
          focus()
        }
      }
      element.clear = () => {
        schemesEditor.clear()
      }
      element.loadModel = (chartModel) => {
        schemesEditor.model = chartModel
      }
      element.getModel = () => {
        return schemesEditor.model
      }
      chartHolder.appendChild(UIElementsSVGLibraly.build())
      return element
    }
  }
  clear() {
    this.element.clear()
  }
  load(model) {
    let bundle = this
    bundle.clear()
    if (model != null) bundle.element.loadModel(model)
  }
  get model() {
    let bundle = this
    return bundle.element.getModel()
  }
}
