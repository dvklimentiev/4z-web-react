import { GMain } from '@/helpers/ui/index.js'
import Preferences from 'Lib/preferences'
import './main.scss'

export default class UIButton {
    static create(c) {
      var node = document.createElement('button')
      node.innerHTML = c
  
      node.setNodeAttributes = function (a) {
        GMain.setAttributes(this, a)
        return this
      }
      node.setCaption = function (c) {
        this.innerHTML = c
        return this
      }
      node.hide = function () {
        this.style.display = 'none'
        return this
      }
      node.show = function () {
        this.style.display = 'block'
        return this
      }
      node.disable = function (e) {
        if (e === undefined) e = true
        if (e) this.setAttribute('disabled', 'disabled')
        else this.removeAttribute('disabled')
        return node
      }
      node.enable = function (e) {
        this.removeAttribute('disabled')
        return node
      }
      node.loading = function (e) {
        if (e) {
          node.classList.add('loading')
          node.disabled = true
        } else {
          node.classList.remove('loading')
          node.disabled = false
        }
      }
      return node
    }
    static Blocked(a) {
      let node = this.create('')
      node.setAttribute('type', 'button')
      if (a) node.setNodeAttributes(a)
      node.classList.add('grv_watch__button_blocked')
  
      node.switchOn = () => {
        node.classList.add('__switchon')
        node.setCaption(GRes.Button.Unblocked[Preferences.G_LOC])
      }
      node.switchOff = () => {
        node.classList.remove('__switchon')
        node.setCaption(GRes.Button.Blocked[Preferences.G_LOC])
      }
  
      node.switchOff()
      return node
    }
    static Send(a) {
      let node = this.create('')
      node.setAttribute('type', 'button')
      node.setNodeAttributes(a)
      node.classList.add('grv_watch__text-send-btn')
      return node
    }
    static ImageButton(a) {
      var node = this.create('[+]')
      node.setAttribute('type', 'button')
      node.setAttribute('tilte', a.caption)
      return node
    }
    static Next(a) {
      var node = this.create(a.caption ? a.caption : '')
      node.setAttribute('type', 'button')
      node.setNodeAttributes(a)
      return node
    }
    static Ok (a) {
      var node = this.create(a.caption ? a.caption : '')
      node.setNodeAttributes(a)
      node.setAttribute('type', 'button')
      node.classList.add('join')
      return node
    }
    static Yes (a) {
      var node = this.create(a.caption ? a.caption : '')
      node.setAttribute('type', 'button')
      node.classList.add('join')
      node.setNodeAttributes(a)
      return node
    }
    static No(a) {
      var node = this.create(a.caption ? a.caption : '')
      node.setAttribute('type', 'button')
      node.classList.add('join')
      node.setNodeAttributes(a)
      return node
    }
    static Cancel(a) {
      var node = this.create(a.caption)
      node.setAttribute('type', 'button')
      node.classList.add('refuse')
      node.setNodeAttributes(a)
      return node
    }
    static Close(a) {
      var node = this.create(a.caption)
      node.setAttribute('type', 'button')
      node.classList.add('refuse')
      node.setNodeAttributes(a)
      return node
    }
    static Delete(a) {
      var node = this.create(a.caption)
      node.setAttribute('type', 'button')
      node.classList.add('grv-watch__button-delete')
      node.setNodeAttributes(a)
      return node
    }
    static Submit(a) {
      var node = this.create(a.caption)
      node.setAttribute('type', 'submit')
      node.classList.add('join')
      node.setNodeAttributes(a)
      return node
    }
    static Reset(a) {
      var node = this.create(a.caption)
      node.setAttribute('type', 'reset')
      node.classList.add('refuse')
      node.setNodeAttributes(a)
      return node
    }
    static Add(a) {
      var node = this.create('')
      node.classList.add('grv-watch__tool-button')
      node.classList.add('__add')
      node.setAttribute('type', 'button')
      node.setAttribute('tilte', a.caption)
      node.setNodeAttributes(a)
      return node
    }
    static Upload(a) {
      var node = this.create(a.caption)
      node.setNodeAttributes(a)
      node.setAttribute('type', 'button')
      node.classList.add('join')
      return node
    }
}