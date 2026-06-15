import './main.scss'

export default class UIToast {
    static EX_SHORT = 500
    static SHORT = 1000
    static LONG = 5000

    static POSITION_TOP = 'top'
    static POSITION_BOTTOM = 'bottom'
    static POSITION_CENTER = 'center'


    constructor(message, duration, position) {
        this.element = createElement(message, position) 
        this.timeTag = null
        this._duration = duration

        function createElement(message, position) {
            let element = document.createElement('div')
            element.classList.add('grv-watch__toastWrap')
            element.style.display = 'none'
            let msgDom = document.createElement('span')
            element.appendChild(msgDom)
            msgDom.innerHTML = message
            var p = initPostion(position)
            if (p.top > -1) {
              element.style.top = p.top + 'px'
            }
            if (p.left > -1) {
              element.style.left = p.left + 'px'
            }

            element.show = function() {
                element.style.display = 'block'
            }
            element.hide = function() {
                element.style.display = 'hide'
            }
            element.isShow = function() {
                return element.style.display == 'block'
            }
            return element
        }

        function initPostion(pos) {
            var height = window.innerHeight,
              point = { top: -1, left: -1 },
              width = window.innerWidth
            switch (pos) {
              case 'top':
                point.top = 10
                break
              case 'bottom':
                point.top = height - 80
                break
              case 'center':
              default:
                point.top = height / 2 - 15
                break
            }
            return point
          } 

        document.body.appendChild(this.element)
    }
    show() {
        this.element.show()
    }
    static show(message, duration, position) {
        let toast = new UIToast(message, duration, position)
        toast.show()
        toast.close()
    }
    static showExShortTop(message) {
      this.show(message, 'EX_SHORT', 'top')
    }
    static showExShortCenter(message) {
      this.show(message, 'EX_SHORT', 'center')
    }
    static showExShortBottom(message) {
      this.show(message, 'EX_SHORT', 'bottom')
    }
    static showShortTop(message) {
      this.show(message, 'SHORT', 'top')
    }
    static showShortCenter(message) {
      this.show(message, 'SHORT', 'center')
    }
    static showShortBottom(message) {
      this.show(message, 'SHORT', 'bottom')
    }
    static showLongTop = function (message) {
      this.show(message, 'LONG', 'top')
    }
    static showLongCenter = function (message) {
      this.show(message, 'LONG', 'center')
    }
    static showLongBottom = function (message) {
      this.show(message, 'LONG', 'bottom')
    }
    
    close() {
        let bundle = this
        let _duration = typeof this._duration == "number" && this._duration > 0 ? this._duration : 1000 
        this.timeTag = setTimeout(function () {
            bundle.element.remove()
            clearTimeout(this.timeTag)
        }, _duration)
    }
  }
  