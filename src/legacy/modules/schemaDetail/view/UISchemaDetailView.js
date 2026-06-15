import UISchemeDetailTopMenu from './UISchemeDetailTopMenu.js'
import UISchemeDetailViewerView from 'Modules/scheme/view/SchemeDetailViewerView.js'
import { GChartRes } from 'Modules/scheme/model/res'

export default function UISchemeDetailView(){
	let UI_Bound = this

	function __constructor(){
		UI_Bound.UI_ObjectAreaTopMenu = new UISchemeDetailTopMenu()
		UI_Bound.schemeArea = new UISchemeDetailViewerView(GChartRes.elementsLib)


		UI_Bound.element  = new ElementFormBox(UI_Bound.UI_ObjectAreaTopMenu, UI_Bound.schemeArea, UI_Bound.UI_DialogInput,UI_Bound.UI_UserTyping)

		UI_Bound.setCurrentPage = function(url,title) {
			UI_Bound.UI_ObjectAreaTopMenu.setCurrentPage(url,title)
		}
		UI_Bound.setOnline = function(state) {
		  UI_Bound.UI_ObjectAreaTopMenu.setOnline(state)
		}
		UI_Bound.setName = function(name) {
			UI_Bound.UI_ObjectAreaTopMenu.setName(typeof name == "string" ? name : "")
		}
		UI_Bound.setData = function(data){
			let _currPage = data.tabs instanceof Object && Object.keys(data.tabs).length ? data.tabs[Object.keys(data.tabs)[Object.keys(data.tabs).length-1]] : null
			if (_currPage) UI_Bound.UI_ObjectAreaTopMenu.setCurrentPage(_currPage.meta.url ? _currPage.meta.url : "", _currPage.meta.title ? _currPage.meta.title : '-')
			else UI_Bound.UI_ObjectAreaTopMenu.setCurrentPage(data.href ? data.href : "", data.title ? data.title : '-')
			UI_Bound.UI_ObjectAreaTopMenu.setOnline(data.netstate)
			UI_Bound.UI_ObjectAreaTopMenu.setName(typeof data.name == "string" ? data.name : "")
		}
		UI_Bound.enabled = () => {
			UI_Bound.UI_DialogInput.enabled()
			UI_Bound.schemeArea.afterUnblocked()
		}
		UI_Bound.disabled = () => {
			UI_Bound.UI_DialogInput.disabled()
			UI_Bound.schemeArea.afterBlocked()
		}
	}
	__constructor()

	function ElementFormBox(_menu, _tape, _edit, _typing){
		let UI_Element_Bound = document.createElement('div')
			UI_Element_Bound.classList.add("object-area-container")
			UI_Element_Bound.classList.add("object-area-container--h100")


		let dialogFeed = document.createElement('div')
			dialogFeed.classList.add("dialog-feed")
			dialogFeed.appendChild(_menu.element)

		let dialogTypeWrap = document.createElement('div')
			dialogTypeWrap.classList.add("dialog-feed--type-wrap")
			//dialogTypeWrap.appendChild(_typing.element)
			dialogTypeWrap.appendChild(_tape.element)

			dialogFeed.appendChild(dialogTypeWrap)
			/** YYY Коментирование реликтового кода*/
			//dialogFeed.appendChild(_edit.element)

		UI_Element_Bound.appendChild(dialogFeed)
		return UI_Element_Bound
	}
}