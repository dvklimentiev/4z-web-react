import { GDate } from "@/helpers/ui/index.js";
import UITable from "UIKit/Table"

export default class UI_TableCertificateItem {
  constructor(data) {
    let _bound = this
    _bound.meta = data

    _bound.cells = []
    _bound.onselect = (e) => {/* ... */ }
    _bound.onremove = (e) => {/* ... */ }

    _bound.element = UITable.row()
    _bound.element.classList.add("sertificates-list--item")
    _bound.cells[0] = UITable.cell()
    _bound.cells[1] = UITable.cell()
    _bound.cells[2] = UITable.cell()
    _bound.cells[3] = UITable.cell()
    _bound.cells[4] = UITable.cell()
    _bound.cells[5] = UITable.cell()

    _bound.element.appendChild(_bound.cells[0])
    _bound.element.appendChild(_bound.cells[1])
    _bound.element.appendChild(_bound.cells[2])
    _bound.element.appendChild(_bound.cells[3])
    _bound.element.appendChild(_bound.cells[4])
    _bound.element.appendChild(_bound.cells[5])

    _bound.element.addEventListener("click", (e) => {
      if (typeof _bound.onselect == "function") _bound.onselect(e)
    })
    if (data) this.configure(data)
  }
  configure(data) {
    let _bound = this

    _bound.cells[0].clear()
    _bound.cells[1].clear()
    _bound.cells[2].clear()
    _bound.cells[3].clear()
    _bound.cells[4].clear()
    _bound.cells[5].clear()

    let labelId = document.createElement("span")
    labelId.classList.add("gwf_owner-item--name")
    let labelDate = document.createElement("span")
    labelDate.classList.add("gwf_owner-item--name")
    let labelCA = document.createElement("span")
    labelCA.classList.add("gwf_owner-item--name")
    let labelExpires = document.createElement("span")
    labelExpires.classList.add("gwf_owner-item--name")
    let labelType = document.createElement("span")
    labelType.classList.add("gwf_owner-item--name")
    let labelState = document.createElement("span")
    labelState.classList.add("gwf_owner-item--name")

    labelId.innerHTML = data.id
    labelDate.innerHTML = data.time ? GDate.formatFull(new Date(data.time)) : "-"
    labelCA.innerHTML = data.ca ? data.ca : "-"
    labelExpires.innerHTML = data.expiry ? data.expiry : "-"
    labelType.innerHTML = data.type ? data.type : "-"
    labelState.innerHTML = "-"

    _bound.cells[0].val(data.id)
    _bound.cells[1].val(new Date(data.time))
    _bound.cells[2].val(data.ca)
    _bound.cells[3].val(data.expiry)
    _bound.cells[4].val(data.type)
    _bound.cells[5].val(true)

    _bound.cells[0].append(labelId)
    _bound.cells[1].append(labelDate)
    _bound.cells[2].append(labelCA)
    _bound.cells[3].append(labelExpires)
    _bound.cells[4].append(labelType)
    _bound.cells[5].append(labelState)
  }
}