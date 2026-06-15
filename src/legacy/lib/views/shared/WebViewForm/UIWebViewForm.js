import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import './main.scss'

/**
 * Расширение класса UIUserFormView для 
 * отображения веб содержимого внешних источников
 */
export default class UIWebViewForm extends UIUserFormView {
  constructor() {
    super()
    let _bound = this
    _bound.body.classList.add("__webview")
    _bound.container = document.createElement("div")
    _bound.container.classList.add("gwf_form-body-container")


    _bound.webView = document.createElement("iframe")
    _bound.webView.width = "100%"
    _bound.webView.height = "100%"
    _bound.webView.setAttribute("frameborder", "0")
    _bound.webView.setAttribute("sandbox", "allow-same-origin")



    _bound.container.appendChild(_bound.webView)
    _bound.body.appendChild(_bound.container)
  }
  configure(data) {
    let _bound = this
    _bound.webView.src = data.url
  }
}