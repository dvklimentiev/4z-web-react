import './main.scss'

export default class UITabBarButton {
    constructor(text) {
      let _bound = this
      _bound.element = document.createElement('button')
      _bound.element.classList.add('gwf_tab-bar--item-button')
      _bound.element.innerHTML = text
      Object.seal(_bound)
    }
  }