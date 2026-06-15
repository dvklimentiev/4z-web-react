import UISwitch from 'UIKit/Switch'
import UILink from 'UIKit/Link'
import UITable from 'UIKit/Table'
import UIAvatar from 'UIKit/Avatar'

export default class UIUserItemView {
  constructor(data) {
    let UI_Bound = this
    UI_Bound.index = undefined

    let UI_Events = new EventEmitter()
    UI_Bound.on = function (event, callback) {
      UI_Events.on(event, callback)
    }
    UI_Bound.onselect = function (e) {
      /* ... */
    }
    UI_Bound.on("select", function (e) {
      if (typeof UI_Bound.onselect === "function") UI_Bound.onselect(e)
    })
    UI_Bound.element = ElementRow()

    function ElementRow() {
      let cells = []
      let UI_Element_Bound = document.createElement("tr")
      UI_Element_Bound.classList.add("gwf__tr-userlist--item")
      UI_Element_Bound.classList.add("clickable")


      cells[0] = UI_Element_Bound.appendChild(UITable.cell()); //index
      cells[1] = UI_Element_Bound.appendChild(UITable.cell()); //avatar + state
      cells[2] = UI_Element_Bound.appendChild(UITable.cell()); //name
      cells[3] = UI_Element_Bound.appendChild(UITable.cell()); //job
      cells[4] = UI_Element_Bound.appendChild(UITable.cell()); //email
      cells[5] = UI_Element_Bound.appendChild(UITable.cell()); //phone

      //cell 0
      let selRowInput = UISwitch.Switcher({ name: "selected" })
      cells[0].append(selRowInput)
      //cell 1		
      let uIcon = UIAvatar.create({ owner: true })
      let uStatusWrap = document.createElement("div")
      uStatusWrap.classList.add("overview-list--status")
      let uStatus = uStatusWrap.appendChild(new ElementStatus())

      cells[1].append(uIcon)
      cells[1].append(uStatusWrap)

      //cell 2		
      let wrapNodeName = document.createElement("div")
      wrapNodeName.classList.add("overview-list--wrap-name")

      let linkName = document.createElement("a")
      linkName.src = "javacript:void(0);"
      linkName.classList.add("grv_watch__user-link")
      let linkNameSpan = document.createElement("span")
      linkName.appendChild(linkNameSpan)
      wrapNodeName.appendChild(linkName)

      cells[2].append(wrapNodeName)

      //cell 3				
      let linkJobWrap = document.createElement("div")
      linkJobWrap.classList.add("grv_watch__user-job")
      let linkJob = UILink.create({ href: "javascript:void(0);" })
      linkJobWrap.appendChild(linkJob)
      let linkJobSpan = document.createElement("span")
      linkJob.appendChild(linkJobSpan)

      cells[3].append(linkJobWrap)
      //cell 4	
      let linkMail = UILink.create({ href: "javascript:void(0);" })
      cells[4].append(linkMail)

      //cell 5	
      let linkPhone = UILink.create({ href: "javascript:void(0);" })
      cells[5].append(linkPhone)


      //functions
      UI_Element_Bound.avatar = function (attr) {
        uIcon.setData(attr.name, attr.avatar)
        return this
      }
      UI_Element_Bound.name = function (t) {
        let _val = typeof t === "string" ? htmlspecialchars(t) : "-"
        linkNameSpan.innerHTML = _val
        cells[2].val(_val)
        return this
      }
      UI_Element_Bound.job = function (t) {
        let _val = typeof t === 'string' ? htmlspecialchars(t) : "-"
        linkJobSpan.innerHTML = _val
        cells[3].val(_val)
        return this
      }
      UI_Element_Bound.email = function (t) {
        linkMail.setCaption(typeof t === 'string' ? htmlspecialchars(t) : "-")
        cells[4].val(typeof t === 'string' ? htmlspecialchars(t) : "")
      }
      UI_Element_Bound.phone = function (t) {
        linkPhone.setCaption(typeof t === 'string' ? htmlspecialchars(t) : "-")
        cells[5].val(typeof t === 'string' ? htmlspecialchars(t) : "")
      }
      UI_Element_Bound.state = function (state) {
        let _val = typeof state === "boolean" ? state : state ? state.toBool() : false
        uStatus.status(_val)
        cells[1].val(_val)
        return this
      }
      UI_Element_Bound.selected = function (state) {
        if (typeof state === "boolean") {
          selRowInput.setChecked(state)
          if (state) UI_Element_Bound.classList.add("__selected")
          else UI_Element_Bound.classList.remove("__selected")
          return this
        } else if (state === undefined) {
          return selRowInput.getChecked()
        }
      }
      UI_Element_Bound.addEventListener('click', function (e) {
        if (e.target.tagName !== "BUTTON") {
          UI_Events.emit('select', { index: UI_Bound.index })
        }
      })
      UI_Element_Bound.addEventListener('contextmenu', function (e) {
        e.preventDefault()
        UI_Events.emit("contextmenu", e)
      })
      return UI_Element_Bound
    }
    function ElementStatus() {
      let UI_Element_Bound = document.createElement("div")
      let uStatusElement = document.createElement("div")
      uStatusElement.classList.add("gwf__netstatus")
      UI_Element_Bound.appendChild(uStatusElement)
      UI_Element_Bound.status = function (e) {
        if (typeof e === "boolean" && e === true) uStatusElement.classList.add("__enabled")
        else if (typeof e === "boolean" && e === false) uStatusElement.classList.remove("__enabled")
        else return false
      }
      return UI_Element_Bound
    }
    if (data instanceof Object) this.setData(data)
  }
  get selected() {
    return this.element.selected()
  }
  set selected(e) {
    this.element.selected(e)
    return this
  }
  toggle() {
    this.selected = !this.selected
    return this
  }
  setData(data) {
    this.index = data ? data.uId : undefined
    let operatorName = data.name
    this.element.avatar({ name: data.name, avatar: data.avatar })
    this.element.name(operatorName)
    this.element.job(data.job)
    this.element.email(data.email)
    this.element.phone(data.phone)
    this.element.state(data.fresh)

    return this
  }
  remove() {
    this.element.remove()
  }

}