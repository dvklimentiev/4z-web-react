import GRes from 'GRes'
import UIView from 'UIKit/View'
import UIColor from 'UIKit/Color'
import Preferences from 'Lib/preferences'

import './main.scss'

export default class UIAvatarInputView extends UIView {
  constructor(option) {
    super()
    let bundle = this
    bundle.name = option && option.name ? option.name : 'avatar'
    bundle.value = undefined
    bundle.isLetter = true

    bundle.on('change', function (e) {
      if (typeof bundle.onchange === 'function') bundle.onchange(e)
    })

    bundle.afterUpdate = function (e) {
      if (e.state) showSuccess(this.element.parentNode, GRes.DB.onsave[Preferences.G_LOC])
    }
    bundle.setData = function (name, avatar) {
      if (!avatar) bundle.element.setName(name ? name : GRes.App.name)
      else bundle.element.setAvatar(avatar)
    }
    bundle.setName = function (name) {
      bundle.element.setName(name)
    }
    bundle.setAvatar = function (data) {
      bundle.element.setAvatar(data)
    }
    bundle.getValue = function () {
      return bundle.element.getDataURL()
    }
    bundle.disable = function () {
      bundle.element.onclick = function (e) {
        return false
      }
    }

    bundle.element = createElementAvatar(GRes.App.name)

    function scaleImageToAvatar(_canvas, image) {
      let ctx = _canvas.getContext('2d')
      ctx.clearRect(0, 0, _canvas.width, _canvas.height)

      ctx.imageSmoothingEnabled = true
      ctx.webkitImageSmoothingEnabled = true
      ctx.msImageSmoothingEnabled = true
      //
      let _w = image.width,
        _h = image.height,
        _kw = 0,
        _kh = 0,
        _dx = 0,
        _dy = 0
      let _k = image.width / image.height
      //
      if (_k > 1) {
        _kh = 90
        _dx = -1 * parseInt(((_kh / _h) * (_w - _h)) / 2)
        _kw = parseInt(_kh * _k)
      } else {
        _kw = 90
        _dy = -1 * parseInt(((_kw / _w) * (_h - _w)) / 2)
        _kh = parseInt(_kw / _k)
      }
      //
      ctx.drawImage(image, _dx, _dy, _kw, _kh)
      ctx.restore()
      return _canvas.toDataURL()
    }

    function createElementAvatar(name) {
      let bundle_Element = document.createElement('div')
      bundle_Element.classList.add('grv_watch__avatar-image')
      bundle_Element.setAttribute('title', GRes.Button.Change[Preferences.G_LOC])

      let _file = document.createElement('input')
      _file.setAttribute('type', 'file')
      _file.addEventListener('change', function (e) {
        if (_file.files[0]) _reader.readAsDataURL(_file.files[0])
      })

      let _reader = new FileReader()
      _reader.onload = function (event) {
        bundle_Element.setAvatar(event.target.result, function (_dataToURL) {
          bundle.value = _dataToURL
          bundle.emit('change', { data: '', target: bundle })
        })
      }
      let _canvas = document.createElement('canvas')
      _canvas.width = 90
      _canvas.height = 90

      bundle_Element.onclick = function (e) {
        _file.click()
      }

      bundle_Element.getDataURL = function () {
        return _canvas.toDataURL()
      }

      bundle_Element.setAvatar = function (src, callback) {
        if (src) {
          let _img = new Image()
          _img.src = src
          _img.onload = function (e) {
            let _dataToUrl = scaleImageToAvatar(_canvas, _img)
            bundle.isLetter = false
            if (typeof callback === 'function') callback(_dataToUrl)
          }
        }
      }
      bundle_Element.setName = function (name, callback) {
        if (name && bundle.isLetter) {
          let _dataToUrl = avatarLetter(_canvas, name.initials()); //UIAvatar.img(name.initials())
          if (typeof callback === 'function') callback(_dataToUrl)
        }
      }
      bundle_Element.appendChild(_canvas)

      function avatarLetter(_canvas, name) {
        let _col01 = UIColor.from(name)
        let ctx = _canvas.getContext('2d')

        let _gradient = ctx.createLinearGradient(45, 70, 45, 20)
        _gradient.addColorStop(0, _col01.normal)
        _gradient.addColorStop(1, _col01.light)

        ctx.fillStyle = _gradient
        ctx.fillRect(0, 0, 90, 90)
        ctx.fillStyle = '#eee'
        ctx.font = '40px Arial'
        ctx.textBaseline = 'middle'
        ctx.textAlign = 'center'
        ctx.fillText(name, 47, 47, 90)

        return _canvas.toDataURL()
      }
      if (name) bundle_Element.setName(name)
      return bundle_Element
    }
  }
}
