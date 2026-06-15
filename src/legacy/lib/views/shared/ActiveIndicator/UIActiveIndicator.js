import './main.scss'

export default class UIActiveIndicator {
    static STATE_DISABLE = 0
    static STATE_ENABLE = 1
    static STATE_START_BLINK = 2
    static STATE_STOP_BLINK = 3
    static STATE_START_ANIMATION = 4
    static STATE_STOP_ANIMATION = 5
  
    constructor(title) {
      let bundle = this
      bundle.title = ''
      bundle._blink = 0
      bundle._visible = false
      bundle._tmr = null
      bundle.element = document.createElement('div')
      bundle.element.classList.add('gwf_activity-indicator')
      if (typeof title === 'string') bundle.title = title
  
      Object.seal(this)
    }
    show() {
      this.element.classList.add('__visible')
      this.element.setAttribute('title', this.title)
    }
    hide() {
      this.element.classList.remove('__visible')
      this.element.removeAttribute('title')
    }
    blink(t) {
      if (typeof t !== 'number') return
      if (t > 0)
        setTimeout(() => {
          this.blinkStop()
          if (this._visible) this.show()
          else this.hide()
        }, t)
      this.blinkStart()
    }
    blinkStart() {
      let _lock = false
      if (this._tmr) this.blinkStop()
      this._tmr = setInterval(() => {
        if (_lock) this.hide()
        else this.show()
        _lock = !_lock
      }, 500)
    }
    blinkStop() {
      if (this._tmr) {
        clearInterval(this._tmr)
      }
      this._tmr = null
    }
    get visible() {
      return this.element.classList.contains('__visible') || false
    }
    set visible(v) {
      this._visible = typeof v === 'boolean' && v === true
      if (this._visible) this.show()
      else this.hide()
    }
  }