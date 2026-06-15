import UIView from "UIKit/View"
import Preferences from 'Lib/preferences'
import GRes from 'GRes'
import './main.scss'

export default class UIEmptyResultView extends UIView {
    constructor() {
      super()
      let bound = this
      bound.element = new Element()
  
      function Element() {
        let element = document.createElement('div')
        element.classList.add('gwf-empty-view')
        let wrap = document.createElement('div')
        wrap.classList.add('__wrap')
  
        let icon = document.createElement('div')
        icon.classList.add('__icon')
  
        let legend = document.createElement('div')
        legend.innerHTML = GRes.User.result.empty[Preferences.G_LOC]
  
        wrap.appendChild(icon)
        wrap.appendChild(legend)
  
        element.appendChild(wrap)
        return element
      }
    }
  }
  