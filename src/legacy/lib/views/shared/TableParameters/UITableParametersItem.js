import UITable from 'UIKit/Table'
import Preferences from 'Lib/preferences'
import './main.scss'

export default class UITableParametersItem {
	constructor(data) {
		let _bound = this
		_bound._value = null
		_bound.onclick = function(e){ /* ... */ }
		_bound.meta = data
		_bound.cells = []
		_bound.element = UITable.row()
		_bound.element.classList.add("gwf_table-parameter-item")
		_bound.element.classList.add("__visible")
		
		_bound.cells[0] = UITable.cell()
		let labelName = document.createElement("span")
			labelName.classList.add("gwf_specification-item--name")
			labelName.innerText = data.caption[Preferences.G_LOC]
		_bound.cells[0].append(labelName)
		_bound.cells[1] = UITable.cell()
		_bound.cells[0].val(data.caption[Preferences.G_LOC])
		_bound.element.appendChild(_bound.cells[0])
		_bound.element.appendChild(_bound.cells[1])

		_bound.element.addEventListener("click", (e)=>{
			if (typeof _bound.onclick === "function") _bound.onclick(e)
		})
	}
	set value(d) {
		let _bound = this
		_bound._value = d
		_bound.cells[1].clear(d)
		if (typeof d !== "number" && typeof d !== "string") return
		_bound.cells[1].val(d)
		if (_bound.type == "text") {
			let labelValue = document.createElement("span")
			labelValue.classList.add("gwf_specification-item--value")
			_bound.cells[1].append(labelValue)
			labelValue.innerHTML = `${d} ${_bound.meta.units[Preferences.G_LOC]}`
		} else if (_bound.type == "link" || _bound.type == "copy") {
			let labelValue = document.createElement("span")
				labelValue.classList.add("gwf_specification-item--value")
			let labelLink = document.createElement("a")
				labelLink.classList.add("gwf_specification-item--link")
				labelValue.appendChild(labelLink)
			_bound.cells[1].append(labelValue)
			labelLink.innerHTML = `${d} ${_bound.meta.units[Preferences.G_LOC]}`
		}
	}
	get value() {
		return this._value
	}
	get type() {
		let _bound = this
		return _bound.meta.type
	}
	get isVisible() {
	  let _bound = this
	  return _bound.element.classList.contains("__visible")
	}
	set isVisible(val) {
	  if (typeof val !== "boolean") return 
	  let _bound = this
	  if (val && !_bound.isVisible) _bound.element.classList.add("__visible")
	  else if (!val && _bound.isVisible) _bound.element.classList.remove("__visible")
	}
}