import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import UIAccordionView from 'UIKit/AccordionView/UIAccordionView.js'
import UIGridView from 'UIKit/GridView/UIGridView.js'
import UIButton from 'UIKit/Button'
import Preferences from 'Lib/preferences/index.js'
import GRes from 'GRes'

export default class UIGChartDataProxyConfiguratorView extends UIUserFormView {
	constructor() {
		super()
		let bound = this
		let manifest = new UIAccordionView()
        let sectionIn = manifest.addSection({caption: GRes.SchemeProxy.settings.fieldsets.incoming.caption[Preferences.G_LOC]})
        let sectionOut = manifest.addSection({caption: GRes.SchemeProxy.settings.fieldsets.outgoing.caption[Preferences.G_LOC]})
        

		bound.inGrid = new UIGridView(GRes.SchemeProxy.settings.fieldsets.incoming.grid)
		bound.outGrid = new UIGridView(GRes.SchemeProxy.settings.fieldsets.outgoing.grid)
		
		sectionIn.addSubView(bound.inGrid)
		sectionOut.addSubView(bound.outGrid)

		//let btnSave = document.createElement("button")
		let btnSave = UIButton.Ok({caption: GRes.Button.Save[Preferences.G_LOC]})
		let wrap = document.createElement("div")
		wrap.classList.add("grid__wrap")
		wrap.appendChild(manifest.element)
		//wrap.appendChild(bound.parametersGrid.element)

		bound.body.appendChild(wrap) 
		bound.footer.appendChild(btnSave)

		btnSave.addEventListener("click", e => {
			bound.emit("save", { incoming: bound.inGrid.data, outgoing: bound.outGrid.data })
		})
		bound.inGrid.on("cell.pick", e => {
			bound.emit("cell.pick", e)
		})
		bound.inGrid.on("cell.change", e=>{
		 	console.log("cell.change", e)
		})
		bound.inGrid.on("cell.select", e=>{
			console.log("cell.select", e)
		})
		bound.inGrid.on("row.select", e=>{
			console.log("row.select", e)
		})

		bound.outGrid.on("cell.pick", e => {
			bound.emit("cell.pick", e)
		})
		bound.outGrid.on("cell.change", e=>{
		 	console.log("cell.change", e)
		})
		bound.outGrid.on("cell.select", e=>{
			console.log("cell.select", e)
		})
		bound.outGrid.on("row.select", e=>{
			console.log("row.select", e)
		})

		sectionIn.expand()
		sectionOut.expand()
	}
	get incoming() {
		return bound.inGrid.data
	}
	set incoming(_data) {
		let bound = this
		bound.inGrid.data = _data 
	}
	get outgoing() {
		return bound.outGrid.data 
	}
	set outgoing(_data) {
		let bound = this
		bound.outGrid.data = _data 
	}
}