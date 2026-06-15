import logoImg from '@/assets/img/logo.png'
import rollingSplashImg from '@/assets/img/rolling-splash-2.svg'
import './main.scss'

export default class UISplash {
  constructor() {
    this.render()
  }

  render() {
    const element = document.createElement('div')
    element.classList.add('grv-watch__launch-splash--overlay')

    const watch = document.createElement('div')
    watch.classList.add('grv-watch__launch-splash')

    const wrap = document.createElement('div')
    wrap.classList.add('launch-splash--wrap')

    const logo = document.createElement('img')
    logo.src = logoImg
    logo.classList.add('splash-logo')
    const title = document.createElement('div')
    title.innerHTML = '<span>4Z Dispatcher Application</span>'
    title.classList.add('splash-title')
    const roll = document.createElement('img')
    roll.src = rollingSplashImg
    roll.classList.add('splash-rolling')

    wrap.append(logo, title, roll)
    watch.appendChild(wrap)
    element.appendChild(watch)

    this.element = element
  }

  show() {
    if (this.element instanceof HTMLElement)
      this.element.style.display = 'block'
  }

  hide() {
    if (this.element instanceof HTMLElement) this.element.style.display = 'none'
  }
}
