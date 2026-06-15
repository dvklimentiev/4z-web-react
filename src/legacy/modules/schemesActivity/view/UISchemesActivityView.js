import GRes from 'GRes'

import UIView from 'UIKit/View'
import Preferences from 'Lib/preferences'
import UITreeView from 'UIKit/TreeView/UITreeView.js'
import UISchemeDetailView from 'Modules/schemaDetail/view/UISchemaDetailView.js'
import UISchemeSettings from 'UI/scheme/SchemeSettings'

export default class UISchemesActivityView extends UIView {
  constructor() {
    super()
    let bound = this
    let pref = new Preferences()

    bound.objsList = new UITreeView()
    bound.UI_DialogClear = new ElementClearForm()
    bound.slaveArea = new UISchemeDetailView()
    bound.UI_ObjectAreaTopMenu = bound.slaveArea.UI_ObjectAreaTopMenu
    bound.schemeArea = bound.slaveArea.schemeArea
    //bound.UI_DialogInput 		= 		bound.slaveArea.UI_DialogInput
    //bound.UI_UserTyping 			= 		bound.slaveArea.UI_UserTyping
    bound.UI_ObjectRightPanel = new UISchemeSettings()

    bound.objsList.on('reset', function (e) {
      bound.hide()
    })
    bound.objsList.on('select', function (e) {
      bound.show()
    })

    bound.slaveArea.UI_ObjectAreaTopMenu.on('toggle', () => {
      let show = !pref.getLocalPreference('dialogRightProfileShow')
      pref.setLocalPreference('dialogRightProfileShow', show)
      if (show) bound.rightShow()
      else bound.rightHide()
    })

    bound.element = ElementTab(
      bound.objsList,
      bound.slaveArea,
      bound.UI_ObjectRightPanel,
      bound.UI_DialogClear
    )
    bound.rightHide = function () {
      this.element.rightHide()
    }

    bound.rightShow = function () {
      this.element.rightShow()
    }
    bound.rightToggle = function () {
      this.element.rightToggle()
    }
    bound.hide = function () {
      this.element.hide()
    }
    bound.show = function () {
      let dialogRightProfileShow = pref.getLocalPreference(
        'dialogRightProfileShow'
      )
      this.element.show(dialogRightProfileShow)
    }
    bound.setData = function (data) {
      this.UI_ObjectRightPanel.setData(data)
      this.slaveArea.setData(data)
    }
    bound.configureReduce = function (data) {
      this.UI_ObjectRightPanel.configureReduce(data)
    }
    bound.blocked = function () {
      this.slaveArea.disabled()
    }
    bound.unblocked = function () {
      this.slaveArea.enabled()
    }
    bound.clear = function () {
      this.objsList.clear()
      this.setData({})
      this.element.hide()
    }
    function ElementTab(_list, _area, _form, _clear) {
      let UI_Element_Bound = document.createElement('div')
      UI_Element_Bound.classList.add('tab__content-item')

      let pContentDialog = document.createElement('div')
      pContentDialog.classList.add('grv-watch__content-main')

      let pContentCentr = document.createElement('div')
      pContentCentr.classList.add('content__center')

      let pContentRight = document.createElement('div')
      pContentRight.classList.add('content__right')

      function initResizeWidth(e) {
        e.preventDefault()
        window.addEventListener('mousemove', resizeWidth, false)
        window.addEventListener('mouseup', stopResizeWidth, false)
      }

      function resizeWidth(e) {
        const x = e.clientX - 55
        if (x > pContentRight.parentElement.offsetWidth * 0.85) return
        if (x < pContentRight.parentElement.offsetWidth * 0.6) return
        const dx = pContentCentr.offsetLeft + pContentCentr.offsetWidth - x
        pContentCentr.style.width = pContentCentr.offsetWidth - dx + 'px'
        pContentRight.style.width = pContentRight.offsetWidth + dx + 'px'
      }

      function stopResizeWidth(e) {
        window.removeEventListener('mousemove', resizeWidth, false)
        window.removeEventListener('mouseup', stopResizeWidth, false)
      }

      const leftResizer = document.createElement('div')
      leftResizer.classList.add('left-resizer')
      leftResizer.addEventListener('mousedown', initResizeWidth, false)

      pContentRight.appendChild(leftResizer)

      pContentCentr.appendChild(_area.element)
      pContentRight.appendChild(_form.element)
      pContentDialog.appendChild(_list.element)

      let grvDialogContentMain = UI_Element_Bound.appendChild(pContentDialog)
      grvDialogContentMain.appendChild(pContentCentr)
      grvDialogContentMain.appendChild(pContentRight)
      let pContentClear = grvDialogContentMain.appendChild(_clear)

      UI_Element_Bound.hide = function () {
        pContentClear.classList.add('__enable')
        pContentCentr.classList.remove('__enable')
        pContentRight.classList.remove('__enable')
      }
      UI_Element_Bound.show = function (dialogRightProfileShow) {
        pContentClear.classList.remove('__enable')
        pContentCentr.classList.add('__enable')
        if (dialogRightProfileShow) {
          pContentRight.classList.add('__enable')
        } else {
          pContentCentr.style.width = 'calc(100% - 265px)'
          pContentRight.classList.remove('__enable')
        } 
      }
      UI_Element_Bound.rightToggle = function () {
        if (pContentRight.classList.contains('__enable')) {
          UI_Element_Bound.rightHide()
        } else {
          UI_Element_Bound.rightShow()
        }
      }
      UI_Element_Bound.rightHide = function () {
        pContentCentr.style.width =
          pContentCentr.offsetWidth + pContentRight.offsetWidth + 'px'
        pContentRight.classList.remove('__enable')
      }
      UI_Element_Bound.rightShow = function () {
        pContentRight.classList.add('__enable')
        pContentCentr.style.width =
          pContentCentr.offsetWidth - pContentRight.offsetWidth + 'px'
      }

      UI_Element_Bound.hide()

      return UI_Element_Bound
    }
    function ElementClearForm() {
      //createDialogClearForm
      let UI_Element_Bound = document.createElement('div')

      let wrap = document.createElement('div')
      wrap.classList.add('objects-box-empty-iage--wrap')
      let clearTextP = document.createElement('p')
      clearTextP.innerHTML = GRes.Info.schemas[Preferences.G_LOC]

      let imgSpalsh = document.createElement('div')
      imgSpalsh.classList.add('grv-watch__dialog-clear--image')

      UI_Element_Bound.classList.add('grv-watch__dialog-clear')
      wrap.appendChild(imgSpalsh)
      wrap.appendChild(clearTextP)

      UI_Element_Bound.appendChild(wrap)
      return UI_Element_Bound
    }
  }
}
