import UIColor from '../Color'
import GRes from 'GRes'
import Preferences from 'Lib/preferences'
import "./main.scss"

export default class UIAvatar {
    static create(options) {
      let bundle = this
      let node = document.createElement('div')
      node.classList.add('grv_watch__avatar')
      let nodeColor = new UIColor('#ff3977'); //"#00b3ee"
  
      let _img = document.createElement('img')
      _img.classList.add('grv_watch__avatar-pic')
      _img.setAttribute('width', '90px')
      _img.setAttribute('height', '90px')
      node.appendChild(_img)
  
      if (typeof options === 'object') {
        if (options.operator) {
          node.classList.add('grv_watch__operator')
        } else if (options.owner) {
          node.classList.add('grv-watch__owner')
        } else if (options.visitor) {
          node.classList.add('grv-watch__visitor')
        }
      }
  
      node.setData = function (name, src) {
        let _name = typeof name === 'string' && name !== '' ? name : GRes.Visitor.item.default[Preferences.G_LOC]
        nodeColor = UIColor.from(_name)
        if (src) _img.src = src
        else _img.src = bundle.img(_name.initials(), nodeColor)
        node.setAttribute('title', _name)
      }
      node.setName = function (name) {
        let _name = typeof name === 'string' && name !== '' ? name : GRes.Visitor.item.default[Preferences.G_LOC]
        nodeColor = UIColor.from(_name)
        _img.src = bundle.img(_name.initials(), nodeColor)
        node.setAttribute('title', _name)
      }
  
      let _name
      if (typeof options === 'string') _name = options
      else if (typeof options === 'object' && typeof options.name === 'string' && options.name !== '')
        _name = options.name
      else _name = GRes.Visitor.item.default[Preferences.G_LOC]
  
      let _avatar = options && options.avatar ? options.avatar : null
  
      node.setData(_name, _avatar)
  
      return node
    }
    static img(name, bgcolor) {
        let _col01 = (bgcolor = bgcolor instanceof UIColor ? bgcolor : new UIColor('#ff3977'))
    
        let _canvas = document.createElement('canvas')
        _canvas.width = 90
        _canvas.height = 90
    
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
  }