import UISwitch from "UIKit/Switch"
import { wrapNode } from "@/helpers/utils"

export default class UITabView {
  constructor(tabs) {
    let bundle = this

    buildElement.apply(this, [tabs])

    function buildElement(tabs) {
      let bundle = this
      bundle.tabs = []

      bundle.element = document.createElement('div')
      bundle.element.classList.add("gwf_tabs-view")

      bundle.header = document.createElement('div')
      bundle.header.classList.add("gwf_tabs-view--header")

      bundle.body = document.createElement('div')
      bundle.body.classList.add("gwf_tabs-view--body")


      bundle.element.appendChild(bundle.header)
      bundle.element.appendChild(bundle.body)

      bundle.tabSwitcher = UISwitch.TabSwitcher(tabs)

      bundle.tabSwitcher.onselect = (i) => {
        bundle.showTabItem(i)
      }
      let headerForm = wrapNode([bundle.tabSwitcher], "gwf_tabs-view--header-wrap")
      let tabsContainer = document.createElement("div")
      tabsContainer.classList.add("gwf_tabs-view--container")

      bundle.header.appendChild(headerForm)
      bundle.container = bundle.body.appendChild(tabsContainer)
    }
  }
  select(i) {
    let bundle = this
    bundle.showTabItem(i)
    bundle.tabSwitcher.select(i)
  }
  hideTabs() {
    let bundle = this
    if (bundle.tabs instanceof Array && bundle.tabs.length) {
      bundle.tabs.forEach(it => it.classList.remove("__selected"))
    }
  }
  showTabItem(i) {
    let bundle = this
    bundle.hideTabs()
    if (bundle.tabs instanceof Array && bundle.tabs.length) {
      let tabItem = bundle.tabs[i]
      if (tabItem instanceof HTMLElement) tabItem.classList.add("__selected")
    }
  }
  clear() {
    if (bundle.tabs instanceof Array && bundle.tabs.length) bundle.tabs.forEach(it => it.remove())
  }
  addTab(element) {
    let bundle = this
    let tabItem = document.createElement("div")
    tabItem.classList.add("gwf_tabs-view--item")
    tabItem.appendChild(element)
    bundle.container.appendChild(tabItem)
    bundle.tabs.push(tabItem)
  }
}