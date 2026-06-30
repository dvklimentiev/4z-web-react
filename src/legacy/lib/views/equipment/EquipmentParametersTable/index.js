import UIView from 'UIKit/View'
import UIAccordionView from 'UIKit/AccordionView/UIAccordionView.js'
import UITableSensorParametersView from 'UI/sensor/TableSensorParameters/UITableSensorParametersView.js'

export default class UIEquipmentParametersTable extends UIView {
	constructor(){
		super()
		this.element = new Element()

		function Element() {
			let paramsOverwiev = new UIAccordionView()
			let element = paramsOverwiev.element
			
			element.addSection = (options)=>{
				return paramsOverwiev.addSection(options)
			}
			element.clearList =()=>{
				paramsOverwiev.clear()
			}
			return element
		}
	}
	get data() {
		return null
	}
	set data(rows) {
		if (rows instanceof Object) {
			let bound = this
			bound.element.clearList()
			
			Object.keys(rows).forEach(key => {
				let paramsTable	= new UITableSensorParametersView()
				paramsTable.data = rows[key].items
				let section = bound.element.addSection({caption: rows[key].name})
				section.addSubView(paramsTable)
				//section.expand()

				paramsTable.on("select", e=>{
					bound.emit("parameters.select", e)
				})
			})
		}
	}
	clear() {
		let bound = this
		bound.element.clearList()
	}
}