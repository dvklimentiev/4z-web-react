import UIJSONViewer from 'UIKit/JSONViewer/UIJSONViewer.js'
import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import Preferences from 'Lib/preferences/index.js'
import UIButton from "UIKit/Button"
import GRes from 'GRes'
import './main.scss'

export default class UIChartModelExportView extends UIUserFormView {
	constructor(){
		super()
		let bundle = this
		bundle.viewer = new UIJSONViewer()
		let btnSave = UIButton.Ok({caption: GRes.Button.Save[Preferences.G_LOC]})
		let viewerWrap = document.createElement("div")
		viewerWrap.classList.add("gwf_json-viewer--wrap")
		viewerWrap.appendChild(bundle.viewer.element)

		bundle.body.appendChild(viewerWrap) 
		bundle.footer.appendChild(btnSave)

		btnSave.addEventListener("click", e => {
			bundle.emit("save", null)
		})
	}
	load(model){
		let bundle = this
		if (bundle.viewer instanceof UIJSONViewer) bundle.viewer.load(model)
	}
}