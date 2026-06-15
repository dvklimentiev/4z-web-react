import './menu.scss'

export default class UIChartMenuListItem {
  constructor(settings, locale) {
    let bound = this

    bound.element = new ElementForm()

    function ElementForm() {
      let element = document.createElement("div")
      element.classList.add("list--menu-item")
      let label = document.createElement("div")
      label.classList.add("list--menu-item--label")

      let icon = document.createElement("div")
      icon.classList.add("list--menu-item--icon")
      if (settings.icon !== null) {
        let img = document.createElement("img")
        img.classList.add("list--menu-item--icon-img")
        img.setAttribute("src", settings.icon)
        icon.appendChild(img)
      }

      element.appendChild(icon)
      element.appendChild(label)

      element.setCaption = (caption) => {
        if (typeof caption == "string") label.innerText = caption
      }
      return element
    }

    bound.configure(settings, locale)
  }
  configure(settings, locale) {
    let bound = this
    if (typeof locale !== "string") locale = "en"
    if (settings instanceof Object) {
      if (settings.caption instanceof Object) bound.caption = settings.caption[locale]
    }
  }
  set caption(value) {
    let bound = this
    bound.element.setCaption(value)
  }
}