import GAnimate from 'UIKit/GAnimate.js'
import { GMain } from '@/helpers/ui/index.js'
import UIAvatar from "UIKit/Avatar"
import Preferences from 'Lib/preferences'
import UIView from 'UIKit/View'
import './main.scss'

export default class UINavigationDrawer extends UIView {
  constructor() {
    super()
    let bundle = this
    bundle.items = []

    bundle.onselect = function (e) {
      /* ... */
    }
  
    let wrap = new ElementWrap()
    bundle.accountMenu = new ElementAccountMenu()
    bundle.menuList = new ElementListBox()
    wrap.append(bundle.accountMenu)
    wrap.append(bundle.menuList)
    bundle.element = wrap

    function ElementWrap() {
      let UI_Element_Bound = document.createElement('div')
      UI_Element_Bound.classList.add('gwf_navigation-drawer')

      let container = document.createElement('div')
      container.classList.add('gwf_navigation-drawer--container')

      UI_Element_Bound.appendChild(container)

      UI_Element_Bound.slideUp = new GAnimate({
        timing: GAnimate.timings.quad,
        init() {
          UI_Element_Bound.style.display = 'block'
          UI_Element_Bound.style.bottom = '-150px'
        },
        draw(progress) {
          UI_Element_Bound.style.bottom = parseInt(progress * 160 - 150) + 'px'
        },
      })
      UI_Element_Bound.slideDown = new GAnimate({
        timing: GAnimate.timings.quad,
        draw(progress) {
          UI_Element_Bound.style.bottom = parseInt((1 - progress) * 160 - 150) + 'px'
        },
      })
      UI_Element_Bound.fadeIn = new GAnimate({
        timing: GAnimate.timings.quad,
        init() {
          UI_Element_Bound.style.display = 'block'
          UI_Element_Bound.style.opacity = 0
        },
        draw(progress) {
          UI_Element_Bound.style.opacity = progress
        },
      })
      UI_Element_Bound.fadeOut = new GAnimate({
        timing: GAnimate.timings.quad,
        init() {
          UI_Element_Bound.style.display = 'block'
          UI_Element_Bound.style.opacity = 1
        },
        draw(progress) {
          UI_Element_Bound.style.opacity = 1 - progress
        },
      })
      UI_Element_Bound.append = function (element) {
        container.appendChild(element)
      }
      return UI_Element_Bound
    }
    function ElementAccountMenu() {
      let UI_Element_Bound = document.createElement('div')
      UI_Element_Bound.classList.add('gwf_navigation-drawer--account-menu')

      let mnuHead = document.createElement('div')
      let mnuBody = document.createElement('div')

      mnuHead.classList.add('gwf_navigation-drawer--account-head')
      mnuBody.classList.add('gwf_navigation-drawer--account-body')

      let aIcon = document.createElement('div')
      aIcon.classList.add('gwf_navigation-drawer--account-icon')

      let aName = document.createElement('div')
      aName.classList.add('gwf_navigation-drawer--account-name')
      let aLink = document.createElement('a')
      aLink.classList.add('gwf_navigation-drawer--account-link')
      aLink.href = 'javascript:void(0);'
      aName.appendChild(aLink)

      let aEmailLink = document.createElement('a')
      aEmailLink.classList.add('gwf_navigation-drawer--account-email')
      aEmailLink.href = 'javascript:void(0);'
      aName.appendChild(aEmailLink)

      mnuBody.appendChild(aIcon)
      mnuBody.appendChild(aName)

      UI_Element_Bound.appendChild(mnuHead)
      UI_Element_Bound.appendChild(mnuBody)

      UI_Element_Bound.setData = function (user) {
        aLink.innerHTML = user.name
        aEmailLink.innerHTML = user.email
        let iAvatarLetter = UIAvatar.create({ name: user.name, avatar: user.avatar })
        aIcon.innerHTML = ''
        aIcon.appendChild(iAvatarLetter)
      }

      return UI_Element_Bound
    }
    function ElementListBox() {
      let UI_Element_Bound = document.createElement('div')
      UI_Element_Bound.classList.add('gwf_navigation-drawer--menu-wrap')
      let stgLeftMenu = document.createElement('ul')
      stgLeftMenu.classList.add('gwf_navigation-drawer--menu')
      let _list = UI_Element_Bound.appendChild(stgLeftMenu)

      UI_Element_Bound.setData = function (items) {
        if (items instanceof Array) {
          for (let i = 0; i < items.length; i++) {
            console.log('G_LOC', Preferences.G_LOC)
            if (!items[i].name[Preferences.G_LOC]) continue
            let __menuItem = new ElementMenuItem(items[i].name[Preferences.G_LOC])
            __menuItem.setAccess(items[i].access)

            __menuItem.addEventListener('click', function (e) {
              bundle.emit('select', { index: i, tag: items[i].tag, target: e.target })
              bundle.hide()
            })
            bundle.items.push(_list.appendChild(__menuItem))
          }
        }
      }
      UI_Element_Bound.setAccess = function (access) {
        if (bundle.items instanceof Array) {
          for (let i = 0; i < bundle.items.length; i++) {
            if (GMain.isElement(_list.childNodes[i])) _list.childNodes[i].setAccess(access || bundle.items[i].access)
          }
        }
      }
      return UI_Element_Bound
    }
    function ElementMenuItem(name) {
      let UI_Element_Bound = document.createElement('li')
      UI_Element_Bound.access = true
      UI_Element_Bound.classList.add('gwf_navigation-drawer--menu-item')
      let mnuItemLink = document.createElement('a')
      mnuItemLink.href = 'javascript:void(0);'
      let mnuItemCaption = document.createElement('span')
      mnuItemCaption.innerHTML = name
      mnuItemLink.appendChild(mnuItemCaption)

      let _badge = document.createElement('div')
      _badge.classList.add('gwf_navigation-drawer--badge')

      UI_Element_Bound.appendChild(mnuItemLink)
      UI_Element_Bound.appendChild(_badge)

      UI_Element_Bound.setBadge = function (n) {
        if (typeof n === 'number' && n > 0) {
          _badge.innerText = n
          _badge.classList.add('__visible')
        } else {
          _badge.innerText = ''
          _badge.classList.remove('__visible')
        }
      }
      UI_Element_Bound.select = function (e) {
        UI_Element_Bound.clearSelect()
        this.classList.add('__active')
      }
      UI_Element_Bound.show = function (p) {
        this.classList.remove('__invisible')
      }
      UI_Element_Bound.hide = function (p) {
        this.classList.add('__invisible')
      }
      UI_Element_Bound.clearSelect = function (e) {
        let _items = UI_Element_Bound.parentElement.childNodes
        for (var i = 0; i < _items.length; i++) {
          _items[i].classList.remove('__active')
        }
      }
      UI_Element_Bound.addEventListener('click', function (e) {
        this.select(e)
      })
      UI_Element_Bound.setAccess = function (access) {
        UI_Element_Bound.access = !!access
        if (access) UI_Element_Bound.show()
        else UI_Element_Bound.hide()
      }
      return UI_Element_Bound
    }
  }
  get visible() {
    return this.element.classList.contains('__visible')
  }
  select(index) {
    let bundle = this
    let _item = bundle.items[index] instanceof HTMLElement ? bundle.items[index] : null
    if (_item) {
      if (typeof _item.select === 'function') _item.select()
      bundle.emit('select', { index: index, target: _item })
    }
  }
  show() {
    let bundle = this
    bundle.element.classList.add('__visible')
  }
  hide() {
    let bundle = this
    bundle.element.classList.remove('__visible')
  }
  fadeIn() {
    let bundle = this
    bundle.show()
    bundle.element.fadeIn(500)
  }
  fadeOut() {
    let bundle = this

    bundle.element.fadeOut(500)
    bundle.hide()
  }
  init(items) {
    let bundle = this
    bundle.menuList.setData(items)
  }
  setData(userData) {
    let bundle = this
    let access = userData.admin == 1
    bundle.accountMenu.setData(userData)
    bundle.menuList.setAccess(access)
  }
  setBadge(index, num) {
    let bundle = this
    if (bundle.items[index]) bundle.items[index].setBadge(num)
  }
  setAccess = function (access) {
    bundle.menuList.setAccess(access)
  }
}
