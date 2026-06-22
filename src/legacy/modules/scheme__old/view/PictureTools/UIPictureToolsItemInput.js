import UIPictureToolsItem from "./UIPictureToolsItem.js";
import './tools.scss'

export default class UIPictureToolsItemInput extends UIPictureToolsItem {
  constructor(settings, locale) {
    super()
    let bound = this

    bound.element = new ElementForm()

    function ElementForm() {
      let element = document.createElement("div")
      element.classList.add("picture-tools--item")

      let input = document.createElement("div")
      input.classList.add("item--input")

      element.appendChild(input)

      element.setValue = (val) => {
        if (val) input.innerText = val
      }
      element.configure = (settings, locale) => {
        //  
      }
      return element
    }

    if (settings) bound.configure(settings, locale)
  }
  set value(val) {
    this.element.setValue(val)
  }

  configure(settings, locale) {
    if (typeof locale !== "string") locale = "en"
    if (settings instanceof Object) {
      if (settings.value) this.value = settings.value
    }
    //this.element.configure(settings, locale)
  }
}