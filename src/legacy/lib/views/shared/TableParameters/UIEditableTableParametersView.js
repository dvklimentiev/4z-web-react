
import UITableParametersView from './UITableParametersView'
import './main.scss'

export default class UI_EditableTableParametersView extends UITableParametersView {
	constructor(fields) {
		super(fields)
		let _bound = this
		_bound.element.classList.add("__editable")
	}
}