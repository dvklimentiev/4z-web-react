import './menu.scss'

export default class UIChartMenuListSection {
  constructor(value) {
    let bound = this
    bound.items = []
    bound.element = new ElementForm()

    function ElementForm() {
      let element = document.createElement("div")
      element.classList.add("list--menu-group")
      let label = document.createElement("div")
      label.classList.add("list--menu-group--label")

      let title = document.createElement("div")
      title.classList.add("list--menu-group--title")
      let toggle = document.createElement("div")
      toggle.classList.add("list--menu-group--toggle")
      let body = document.createElement("div")
      body.classList.add("list--menu-group--body")

      label.appendChild(title)
      label.appendChild(toggle)
      element.appendChild(label)
      element.appendChild(body)

      element.setCaption = (caption) => {
        if (typeof caption == "string") title.innerText = caption
      }
      element.append = (node) => {
        if (node) body.appendChild(node)
      }
      label.addEventListener("click", e => {
        label.toggleAttribute("open")
        body.toggleAttribute("open")
      })

      return element
    }

    if (typeof value == "string") bound.element.setCaption(value)
  }

  set caption(value) {
    let bound = this
    bound.element.setCaption(value)
  }
  append(item) {
    let bound = this
    bound.items.push(item)
    bound.element.append(item.element)
    return bound.items.lastIndexOf(item)
  }
}