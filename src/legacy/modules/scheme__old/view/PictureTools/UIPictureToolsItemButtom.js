import UIPictureToolsItem from "./UIPictureToolsItem.js";
import './tools.scss'

export default class UIPictureToolsItemButtom extends UIPictureToolsItem {
  constructor(settings, locale) {
    super()
    let bound = this

    bound.element = new ElementForm()
    bound.element.addEventListener("click", e => {
      bound.emit("click", null)
    })

    function ElementForm() {
      let element = document.createElement("div")
      element.classList.add("picture-tools--item")

      let header = document.createElement("div")
      header.classList.add("item--header")

      let caption = document.createElement("div")
      caption.classList.add("item--header-caption")

      let icon = document.createElement("div")
      icon.classList.add("item--icon")

      element.appendChild(icon)
      header.appendChild(caption)
      element.appendChild(header)

      element.configure = (settings, locale) => {
        if (settings instanceof Object) {
          if (typeof settings.name == "string") element.classList.add(settings.name)
          if (settings.caption instanceof Object) caption.innerText = settings.caption[locale]
        }
      }

      return element
    }
    if (settings) bound.configure(settings, locale)
  }
  configure(settings, locale) {
    if (typeof locale !== "string") locale = "en"
    this.element.configure(settings, locale)
  }
}