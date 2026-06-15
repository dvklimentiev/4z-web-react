import './main.scss'

export default class UITabBarItem {
    constructor() {
      let _bound = this
      _bound.onclick = (e) => {
        /* ... */
      }
      _bound.element = document.createElement('div')
      _bound.element.classList.add('gwf_tab-bar--item')
      _bound.element.classList.add('__visible')
      let container = document.createElement('div')
      container.classList.add('gwf_tab-bar--item-container')
      this._container = _bound.element.appendChild(container)
    }
    get isVisible() {
      let _bound = this
      return _bound.element.classList.contains('__visible')
    }
    set isVisible(val) {
      if (typeof val !== 'boolean') return
      let _bound = this
      if (val && !_bound.isVisible) _bound.element.classList.add('__visible')
      else if (!val && _bound.isVisible) _bound.element.classList.remove('__visible')
    }
    addSubView(view) {
      this._container.appendChild(view.element)
      this.element.addEventListener('click', (e) => {
        if (typeof this.onclick === 'function') this.onclick(e)
      })
    }
    active(a) {
      if (a === true) this.element.classList.add('__active')
      else if (a === false) this.element.classList.remove('__active')
    }
  }