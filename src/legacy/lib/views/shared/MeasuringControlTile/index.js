import UIView from "UIKit/View"
import UIButton from "UIKit/Button"
import circleGreenImg from '@/assets/img/svg/info-circle-green.svg'
import VFrame from '../../../../modules/scheme/model/VFrame.js'
import './main.scss'

export default class UIMeasuringControlTileItem extends UIView {
  constructor(){
    super()
    
    let bundle = this
    bundle._frame = new VFrame(null, null, 180, 125)
    bundle.val = null
    bundle.conf = null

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
    bundle.setVal = (value) => {
      this.element.val(value)
    }

    function createView() {
      let element = document.createElement("div")
      element.classList.add("measuring-block-info")
      let row01 = document.createElement("div")
      row01.classList.add("col-12")
      row01.classList.add("top-row")
      row01.classList.add("d-flex")
      let row02 = document.createElement("div")
      row02.classList.add("col-12")
      row02.classList.add("btm-row")
      row02.classList.add("d-flex")

      let mName = document.createElement("div")
      mName.classList.add("measuring-type")
      mName.classList.add("col-8")

      let mStatus = document.createElement("div")
      mStatus.classList.add("icon-status")
      mStatus.classList.add("col-1")
      
      let mUnitName = document.createElement("div")
      mUnitName.classList.add("symbols-units-block")
      mUnitName.classList.add("col-3")
      
      let mUnitType = document.createElement("div")
      mUnitType.classList.add("measurement-units-block")
      mUnitType.classList.add("col-6")

      let mValue = document.createElement("div")
      mValue.classList.add("value-block")
      mValue.classList.add("col-6")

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
      let elValue = document.createElement("p")
      elValue.classList.add("value-control")
      let btnOk = UIButton.Ok({caption: "Включить"})
      btnOk.classList.add("control")

      mName.appendChild(elName)
      mStatus.appendChild(elStatus)
      mUnitName.appendChild(elUnitName)

      mUnitType.appendChild(elValue)
      mValue.appendChild(btnOk)

      element.appendChild(row01)
      element.appendChild(row02)

      element.hide = function(){
        if (element.classList.contains("__visible")) element.classList.remove("__visible") 
      }
      element.show = function(){
        element.classList.add("__visible")
      }

      btnOk.addEventListener("click", e=>{
        btnOk.loading(true)
        bundle.emit("command", {type: bundle.conf.parameterName, val: bundle.val})
        setTimeout(()=>{btnOk.loading(false)},1000)
      })

      element.configure = function(config) {
        
        if (!(config instanceof Object)) return
        bundle.conf = config
        elName.innerHTML = config.parameterCaption || "-"
        elUnitName.innerHTML = config.parameterName || "-"
        element.val(config.parameterValue)	
      }
      element.val = function(value) {
        bundle.val = value
        if (value == 1) {
          elValue.innerHTML = "Вкл."
          elValue.classList.remove("disactive")
          elValue.classList.add("active")
          btnOk.loading(false)
          btnOk.innerHTML = "Выключить"
        } else if (value == 0) {
          elValue.innerHTML = "Выкл."
          elValue.classList.remove("active")
          elValue.classList.add("disactive")
          btnOk.loading(false)
          btnOk.innerHTML = "Включить"
        } else {
          elValue.innerHTML = "?"
          elValue.classList.remove("active")
          elValue.classList.remove("disactive")
          btnOk.loading(true)
          btnOk.innerHTML = ""
        }
      }
      element.clear = function() {
        elName.innerHTML = "-"
        elUnitName.innerHTML = "-"
        elValue.innerHTML = "-"
      }

      return element
    }
  }
  hide(){
    let bundle = this
    bundle.element.hide()
  }
  show(){
    let bundle = this
    bundle.element.show()
  }
}