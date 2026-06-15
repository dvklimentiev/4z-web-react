import GRes from 'GRes'
import EventEmitter from 'Lib/dispatcher/EventEmitter.js'
import UIToolBar from 'UIKit/ToolBar'
import Preferences from 'Lib/preferences'
import UINetworkIndicatorView from 'UIKit/NetworkIndicatorView'
import './main.scss'

export default function UIActivityBar() {
  const bundle = this
  const UI_Events = new EventEmitter()

  let menuItems = [
    { name: 'schemes', caption: GRes.Tab.schemes.name[Preferences.G_LOC] },
    {
      name: 'equipments',
      caption: GRes.Tab.equipments.name[Preferences.G_LOC],
    },
    { name: 'analytics', caption: GRes.Tab.analytics.name[Preferences.G_LOC] },
    { name: 'settings', caption: GRes.Tab.settings.name[Preferences.G_LOC] },
    { name: 'tariff', caption: GRes.Tab.tariff.name[Preferences.G_LOC] },
    {
      name: 'favourites',
      caption: GRes.Tab.favourites.name[Preferences.G_LOC],
    },
  ]
  function __constructor() {
    bundle.on = function (event, callback) {
      UI_Events.on(event, callback)
    }
    bundle.on('close', function (e) {
      if (typeof bundle.onclose === 'function') bundle.onclose(e)
    })
    bundle.on('select', function (e) {
      if (typeof bundle.onselect === 'function') bundle.onselect(e)
    })
    bundle.on('about', function (e) {
      if (typeof bundle.onabout === 'function') bundle.onabout(e)
    })
    bundle.on('navigate', function (e) {
      if (typeof bundle.onnavigate === 'function') bundle.onnavigate(e)
    })
    bundle.onclose = function (e) {
      /* ... */
    }
    bundle.onselect = function (e) {
      /* ... */
    }
    bundle.onnavigate = function (e) {
      /* ... */
    }
    bundle.element = new ElementBox()
    bundle.setUser = function (user) {
      //
    }

    bundle.menu = new UIToolBar(menuItems)
    bundle.menu.onselect = function (e) {
      UI_Events.emit('select', e)
    }

    bundle.networkIndicator = new UINetworkIndicatorView()
    bundle.themeToggle = new ElementThemeToggle()

    bundle.element.addMainMenu(bundle.menu)
    bundle.element.addTool(bundle.themeToggle)
    bundle.element.addTool(bundle.networkIndicator)

    bundle.select = function (i) {
      bundle.menu.select(i)
    }
    bundle.badge = function (i, num) {
      bundle.menu.badge(i, num)
    }
    bundle.addUpgradeItem = function () {
      bundle.menu.addItem({
        name: 'upgrade',
        caption: GRes.Tab.upgrade.name[Preferences.G_LOC],
      })
    }
    bundle.removeUpgradeItem = function () {
      bundle.menu.removeItem('upgrade')
    }
    bundle.addAffiliateItem = function () {
      bundle.menu.addItem({
        name: 'affiliate',
        caption: GRes.Tab.affiliate.name[Preferences.G_LOC],
      })
    }
    bundle.removeAffiliateItem = function () {
      bundle.menu.removeItem('affiliate')
    }
    bundle.networkIndicate = function (b) {
      if (b) bundle.networkIndicator.begin()
      else bundle.networkIndicator.end()
    }
  }

  function ElementBox() {
    let UI_Element_Bound = document.createElement('header')
    UI_Element_Bound.classList.add('main_header')

    let grvLogo = new ElementLogo()

    let grvHeaderContent = document.createElement('div')
    grvHeaderContent.classList.add('container')
    grvHeaderContent.classList.add('flex')

    let grvHeaderFooter = document.createElement('div')
    grvHeaderFooter.classList.add('header__footer')

    let grvHeaderMenuWrap = document.createElement('div')
    grvHeaderMenuWrap.classList.add('header_menu--wrap')

    UI_Element_Bound.addMainMenu = function (menu) {
      grvHeaderMenuWrap.appendChild(menu.element)
    }
    UI_Element_Bound.addTool = function (tool) {
      grvHeaderFooter.appendChild(tool.element)
    }

    grvHeaderContent.appendChild(grvHeaderMenuWrap)
    grvHeaderContent.appendChild(grvHeaderFooter)

    UI_Element_Bound.appendChild(grvLogo)
    UI_Element_Bound.appendChild(grvHeaderContent)
    return UI_Element_Bound
  }

  function ElementLogo() {
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('logo__left-panel')

    let grvLogoLink = document.createElement('a')
    grvLogoLink.classList.add('logo')
    grvLogoLink.href = 'javascript:void(0);'

    UI_Element_Bound.addEventListener('click', function (e) {
      UI_Events.emit('navigate', e)
    })

    UI_Element_Bound.appendChild(grvLogoLink)
    return UI_Element_Bound
  }

  function ElementThemeToggle() {
    let UI_Element_Bound = document.createElement('button')
    UI_Element_Bound.classList.add('theme-toggle')
    UI_Element_Bound.setAttribute('type', 'button')
    UI_Element_Bound.setAttribute('title', 'Theme')
    UI_Element_Bound.innerHTML = '☾'

    function setTheme(isDark) {
      document.body.classList.toggle('__dark-theme', isDark)
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
      UI_Element_Bound.classList.toggle('__active', isDark)
      UI_Element_Bound.innerHTML = isDark ? '☀' : '☾'
    }

    UI_Element_Bound.addEventListener('click', function () {
      setTheme(!document.body.classList.contains('__dark-theme'))
    })

    setTheme(localStorage.getItem('theme') === 'dark')

    return {
      element: UI_Element_Bound,
    }
  }

  __constructor()
}
