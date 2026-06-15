import UIView from "UIKit/View"
import circleGreenImg from '@/assets/img/svg/info-circle-green.svg'

import './main.scss'

export default class UIMeasuringTileItem extends UIView {
  constructor() {
    super()
    let bundle = this
    bundle.element = createView()

    bundle.clear = () => {
      this.element.clear()
    }
    bundle.configure = (config) => {
      this.element.configure(config)
    }
    bundle.val = (value) => {
      this.element.val(value)
    }

    function createView() {
      let element = document.createElement("div")
      element.classList.add("measuring-block-info")
      let row01 = document.createElement("div")
      //row01.classList.add("col-12")
      row01.classList.add("top-row")
      row01.classList.add("d-flex")
      let row02 = document.createElement("div")
      //row02.classList.add("col-12")
      row02.classList.add("btm-row")
      row02.classList.add("d-flex")

      let mName = document.createElement("div")
      mName.classList.add("measuring-type")
      //mName.classList.add("col-8")

      let mStatus = document.createElement("div")
      mStatus.classList.add("icon-status")
      //mStatus.classList.add("col-1")

      let mUnitName = document.createElement("div")
      mUnitName.classList.add("symbols-units-block")
      //mUnitName.classList.add("col-3")

      let mUnitType = document.createElement("div")
      mUnitType.classList.add("measurement-units-block")
      //mUnitType.classList.add("col-6")

      let mValue = document.createElement("div")
      mValue.classList.add("value-block")
      //mValue.classList.add("col-6")

      row01.appendChild(mName)
      row01.appendChild(mStatus)
      row01.appendChild(mUnitName)

      row02.appendChild(mUnitType)
      row02.appendChild(mValue)

      let elName = document.createElement("p")
      elName.classList.add("measuring-type-name")
      let elStatus = document.createElement("img")
      elStatus.setAttribute("src", circleGreenImg)
      let elUnitName = document.createElement("p")
      elUnitName.classList.add("symbols-units")
      let elUnitType = document.createElement("p")
      elUnitType.classList.add("measurement-units")
      let elValue = document.createElement("p")
      elValue.classList.add("value")

      mName.appendChild(elName)
      mStatus.appendChild(elStatus)
      mUnitName.appendChild(elUnitName)

      mUnitType.appendChild(elUnitType)
      mValue.appendChild(elValue)

      element.appendChild(row01)
      element.appendChild(row02)

      element.hide = function () {
        if (element.classList.contains("__visible")) element.classList.remove("__visible")
      }
      element.show = function () {
        element.classList.add("__visible")
      }

      element.configure = function (config) {
        if (!(config instanceof Object)) return
        elName.innerHTML = config.parameterName || "-"
        elUnitName.innerHTML = config.parameterSymbol || "-"
        elUnitType.innerHTML = config.parameterUnit || "-"
        elValue.innerHTML = config.parameterValue || "0.0"
      }
      element.val = function (value) {
        elValue.innerHTML = value
      }
      element.clear = function () {
        elName.innerHTML = "-"
        elUnitName.innerHTML = "-"
        elUnitType.innerHTML = "-"
        elValue.innerHTML = "-"
      }

      return element
    }
  }
  hide() {
    let bundle = this
    bundle.element.hide()
  }
  show() {
    let bundle = this
    bundle.element.show()
  }
}