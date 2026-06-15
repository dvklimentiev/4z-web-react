
import UITable from 'UIKit/Table'
import "./main.scss"


export default class UITableSensorParameterItem {
	constructor(data) {
		let _bound = this
		_bound.meta = data

		_bound.cells = []
		_bound.onselect = (e)=> {/* ... */}

		_bound.element = UITable.row()
		_bound.element.classList.add("parameters-list--item")
		_bound.cells[0] = UITable.cell()
		_bound.cells[1] = UITable.cell()
		_bound.cells[2] = UITable.cell()
		_bound.cells[3] = UITable.cell()
		_bound.cells[4] = UITable.cell()

		_bound.element.appendChild(_bound.cells[0])
		_bound.element.appendChild(_bound.cells[1])
		_bound.element.appendChild(_bound.cells[2])
		_bound.element.appendChild(_bound.cells[3])
		_bound.element.appendChild(_bound.cells[4])
		
		_bound.element.addEventListener("click", (e)=>{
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
		
		let lblId = document.createElement("span")
			lblId.classList.add("gwf_param-item--id")
		let lblName = document.createElement("span")
			lblName.classList.add("gwf_param-item--name")
		let lblProperty = document.createElement("span")
			lblProperty.classList.add("gwf_param-item--poperty")
		let lblType = document.createElement("span")
			lblType.classList.add("gwf_param-item--type")
		let lblUnit = document.createElement("span")
			lblUnit.classList.add("gwf_param-item--unit")
		
		_bound.cells[0].val(data.parameterId)
		_bound.cells[1].val(data.parameter)
		_bound.cells[2].val(data.property)
		_bound.cells[3].val(data.type)
		_bound.cells[4].val(data.unit)
		
		lblId.innerText			= data.parameterId
		lblName.innerText		= data.parameter
		lblProperty.innerText	= data.property
		lblType.innerText		= data.type
		lblUnit.innerText		= data.unit

		_bound.cells[0].append(lblId)
		_bound.cells[1].append(lblName)
		_bound.cells[2].append(lblProperty)
		_bound.cells[3].append(lblType)
		_bound.cells[4].append(lblUnit)
	}
}