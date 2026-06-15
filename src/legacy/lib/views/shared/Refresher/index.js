import './main.scss'

export default class UIRefresher {
  constructor() {
    let _bound = this
    _bound.element = document.createElement("div")
    _bound.element.classList.add("gwf_refresher")

    let _loadingImg = document.createElement("div")
    _loadingImg.classList.add("gwf_refresher-image")

    _bound.element.appendChild(_loadingImg)
  }
  beginRefresh() {
    this.element.classList.add("__active")
  }
  endRefresh() {
    this.element.classList.remove("__active")
  }
}
