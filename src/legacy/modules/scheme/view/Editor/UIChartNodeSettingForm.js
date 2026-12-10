import { GChartRes } from '../../model/res'
import UIChartNode from '../../view/Elements/UIChartNode.js'
import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import UIText from 'UIKit/Text'
import Preferences from 'Lib/preferences/index.js'
import UISwitch from 'UIKit/Switch'
import UIForm from 'UIKit/Form'
import UIAccordionView from 'UIKit/AccordionView/UIAccordionView.js'
import { wrapNode } from '@/helpers/utils/index.js'

import '../main.scss'
import './editor.scss'

export default class UIChartNodeSettingForm extends UIUserFormView {
  constructor(data, locale, onPickImage) {
    super()
    let bundle = this

    bundle.element = new ElementForm(data)
    // bundle.configure = function (data) {
    //   bundle.element.setData(data)
    // }
    bundle.afterUpdate = function (e) {
      bundle.element.afterUpdate(e)
    }
    function ElementForm(data) {
      let elementBound = UIForm.create({ name: 'nodeSetting' })
      elementBound.classList.add('form--right-setting')

      let formHeader = document.createElement('div')
      formHeader.classList.add('form-header')
      elementBound.appendChild(formHeader)
      let _title = document.createElement('h3')
      _title.classList.add('settings--h3')
      _title.innerHTML = GChartRes.settingsForm.caption[locale]
      formHeader.appendChild(_title)

      let formBody = document.createElement('div')
      formBody.classList.add('form-body')
      elementBound.appendChild(formBody)

      let formFooter = document.createElement('div')
      formFooter.classList.add('form-footer')

      elementBound.appendChild(formFooter)

      let lblName = UIText.Label({ caption: 'Name' })
      let inpName = UIText.editText({ name: 'name' })

      let lblType = UIText.Label({ caption: 'Type' })
      let inpType = UIText.editText({ name: 'type' })
      inpType.disable()

      let lblX = UIText.Label({ caption: 'X:' })
      let inpX = UIText.editNumber({ name: 'x', max: 2000 })

      let lblY = UIText.Label({ caption: 'Y:' })
      let inpY = UIText.editNumber({ name: 'y', max: 2000 })

      let lblWidth = UIText.Label({ caption: 'Width:' })
      let inpWidth = UIText.editNumber({ name: 'width', max: 2000 })

      let lblHeight = UIText.Label({ caption: 'Height:' })
      let inpHeight = UIText.editNumber({ name: 'height', max: 2000 })

      let lblMaintain = UIText.Label({ caption: 'Maintain proportions' })
      let inpMaintain = UISwitch.Switcher({ name: 'maintain' })

      let fsetSettings = new UIAccordionView()
      let mGeneral = fsetSettings.addSection({ caption: 'General' })
      let mFrame = fsetSettings.addSection({ caption: 'Frame' })
      let mParameters = fsetSettings.addSection({ caption: 'Parameters' })
      let mExportParameters = fsetSettings.addSection({
        caption:
          GChartRes.settingsForm.fieldsets.manifest.fieldsets.incoming.caption[
            locale
          ],
      })
      let mInvocations = fsetSettings.addSection({
        caption:
          GChartRes.settingsForm.fieldsets.manifest.fieldsets.outgoing.caption[
            locale
          ],
      })

      mGeneral.expand()
      mFrame.expand()
      mParameters.expand()
      mExportParameters.expand()
      mInvocations.expand()

      formBody.appendChild(fsetSettings.element)

      mGeneral.addSubView(wrapNode([lblType, inpType], 'setting-field'))
      mFrame.addSubView(wrapNode([lblX, inpX], 'setting-field'))
      mFrame.addSubView(wrapNode([lblY, inpY], 'setting-field'))
      mFrame.addSubView(wrapNode([lblWidth, inpWidth], 'setting-field'))
      mFrame.addSubView(wrapNode([lblHeight, inpHeight], 'setting-field'))
      mFrame.addSubView(wrapNode([lblMaintain, inpMaintain], 'setting-field'))

      elementBound.addEventListener('change', function (e) {
        bundle.emit('update', _toData(elementBound))
        e.preventDefault()
        return false
      })
      elementBound.addEventListener('submit', function (e) {
        bundle.emit('update', _toData(elementBound))
        e.preventDefault()
        return false
      })
      function _toData(form) {
        let data = UIForm.toObject(form, (key) => ~['type'].indexOf(key))
        data.frame = UIForm.toObject(
          form,
          (key) => ~['x', 'y', 'width', 'height', 'maintain'].indexOf(key),
        )
        data.parameters = UIForm.toObject(
          form,
          (key) =>
            Boolean(key) &&
            !['type', 'x', 'y', 'width', 'height', 'maintain'].includes(key),
        )
        return data
      }
      elementBound.configure = function (node) {
        if (node instanceof UIChartNode) {
          let parameters = node.parameters
          let invocations = node.invocations

          inpType.setText(node.type)

          Object.keys(parameters).forEach((key, index) => {
            let param = parameters[key]
            let lblFeld = UIText.Label({ caption: param.caption[locale] })
            let inpFeld = null

            switch (param.type) {
              case 'boolean':
                inpFeld = UISwitch.Switcher({ name: key })
                inpFeld.setChecked(param.value)
                break
              case 'number':
                inpFeld = UIText.editNumber({ name: key, max: 9999 })
                inpFeld.setValue(param.value)
                break
              case 'int':
                inpFeld = UIText.editNumber({
                  name: key,
                  max: param.max || 999,
                  min: param.min || 0,
                })
                inpFeld.setValue(param.value)
                break
              case 'float':
                inpFeld = UIText.editText({ name: key })
                inpFeld.setText(param.value)
                break
              case 'string':
              default:
                inpFeld = UIText.editText({ name: key })
                inpFeld.setText(param.value)
                break
            }

            const field = wrapNode([lblFeld, inpFeld], 'setting-field')

            const colorKeys = ['bgColor', 'textColor', 'strColor', 'color']

            if (param.type === 'string' && colorKeys.includes(key)) {
              const control = document.createElement('div')
              control.className = 'scheme-color-control'

              const picker = document.createElement('input')
              picker.type = 'color'
              picker.className = 'scheme-color-picker'
              picker.setAttribute(
                'aria-label',
                locale === 'ru' ? 'Выбрать цвет' : 'Choose color',
              )

              // Имя остаётся только у исходного текстового поля.
              inpFeld.replaceWith(control)
              control.append(picker, inpFeld)

              function syncPicker() {
                const value = inpFeld.value.trim()

                // Нестандартные значения и transparent сохраняем в тексте.
                picker.value = /^#[0-9a-f]{6}$/i.test(value) ? value : '#000000'
              }

              function applyColor(value) {
                if (inpFeld.value === value) return

                inpFeld.value = value
                syncPicker()
                inpFeld.dispatchEvent(new Event('change', { bubbles: true }))
              }

              syncPicker()
              inpFeld.addEventListener('input', syncPicker)

              picker.addEventListener('change', (event) => {
                event.stopPropagation()
                applyColor(picker.value)
              })

              if (key === 'bgColor') {
                const clearButton = document.createElement('button')
                clearButton.type = 'button'
                clearButton.className = 'scheme-color-clear'
                clearButton.textContent =
                  locale === 'ru' ? 'Без фона' : 'No background'
                clearButton.addEventListener('click', () => {
                  applyColor('transparent')
                })
                control.appendChild(clearButton)
              }
            }

            if (node.type === 'Image' && key === 'srcImage' && onPickImage) {
              // Значение остаётся в форме для сохранения и undo/redo.
              inpFeld.type = 'hidden'
              lblFeld.remove()
              const button = document.createElement('button')
              button.type = 'button'
              button.className = 'scheme-image-picker-button'
              button.setAttribute('aria-haspopup', 'dialog')

              const imageItem = GChartRes.elementsLib.Standart.find(
                (item) => item.name === 'Image',
              )

              if (imageItem?.icon) {
                const icon = document.createElement('img')
                icon.src = imageItem.icon
                icon.alt = ''
                icon.width = 16
                icon.height = 16
                button.appendChild(icon)
              }

              button.append(
                locale === 'ru' ? 'Выбрать из галереи' : 'Choose from gallery',
              )
              button.addEventListener('click', () => onPickImage())
              field.appendChild(button)
            }

            mParameters.addSubView(field)
          })

          Object.keys(parameters).forEach((key, index) => {
            let param = parameters[key]
            let lblInfoName = UIText.Label({ caption: param.caption[locale] })
            let lblInfoKey = UIText.Label({ caption: key })
            let lblInfoType = UIText.Label({ caption: param.type })

            mExportParameters.addSubView(
              wrapNode(
                [lblInfoName, lblInfoKey, lblInfoType],
                'manifest-field',
              ),
            )
          })

          Object.keys(invocations).forEach((key) => {
            let it = invocations[key]
            let lblInfoName = UIText.Label({ caption: key })
            let lblInfoKey = UIText.Label({ caption: '' })
            let lblInfoType = UIText.Label({ caption: it.type })

            mInvocations.addSubView(
              wrapNode(
                [lblInfoName, lblInfoKey, lblInfoType],
                'manifest-field',
              ),
            )
          })
        }
      }
      elementBound.setFrame = function (data) {
        if (!data) return
        inpX.setText(data.x)
        inpY.setText(data.y)
        inpWidth.setText(data.width)
        inpHeight.setText(data.height)
        inpMaintain.setChecked(true)
      }
      elementBound.afterUpdate = function (e) {
        setTimeout(function () {
          //UIToast.showShortBottom(GRes.Form.update[Preferences.G_LOC])
          //btnOk.loading(false)
        }, 100)
      }
      if (data) elementBound.setData(data)
      return elementBound
    }
  }
  get frame() {
    return GForm.toObject(
      form,
      (key) => ~['x', 'y', 'width', 'height', 'maintain'].indexOf(key),
    )
  }
  set frame(data) {
    let bundle = this
    if (bundle.element) bundle.element.setFrame(data)
  }
  configure(node) {
    let bundle = this
    if (bundle.element) bundle.element.configure(node)
  }
  hide() {
    let bundle = this
    if (bundle.element) {
      bundle.element.classList.remove('__visible')
    }
  }
  show() {
    let bundle = this
    if (bundle.element) {
      bundle.element.classList.add('__visible')
    }
  }
}
