import GRes from 'GRes'

import UIView from "UIKit/View"
import UIActivityBarController from "UIKit/ActivityBarController"
import UINavigationDrawer from "UIKit/NavigationDrawer"

import UIDashboardView from "Modules/dashboard/view"

import UIEquipmentsActivityView from "Modules/equipmentsActivity/view/UIEquipmentsActivityView.js"
import UISchemesActivityView from "Modules/schemesActivity/view/UISchemesActivityView.js"
import UIUsersActivityView from "Modules/usersActivity/view/UIUsersActivityView.js"
import UIArchiveActivityView from "Modules/archiveActivity/view/UIArchiveActivityView.js"

import UIReduceDialogView from "Modules/reduceDialog/view"
import UIActivityBar from 'UIKit/ActivityBar'


export default class UIMainView extends UIView {
	constructor({ datasetsManager, ladgerManager, equipmentsManager }){
		super()
		let bundle = this
		
		bundle.__onfocus = true
		bundle.iSrvMsgNew = null
		bundle.iSrvMsgClose = null
		bundle.Page = null
		bundle.windowFocusTimer = null
		bundle.licenseUpgradeForm = null
		bundle.currentModalDialog = null
		let _UIActivityBarController = new UIActivityBarController()

		bundle.dashBoard 			= new UIDashboardView()  			//ПУСТАЯ ВКЛАДКА
		//bundle.UI_SettingBox 		= new UI_SettingBox() 			//ВКЛАДКА НАСТРОЙКИ
		bundle.UIUsersActivityView 			= new UIUsersActivityView() 				//ВКЛАДКА ОПЕРАТОРЫ
		// bundle.UI_VisitorBox 		= new UI_VisitorBox() 			//ВКЛАДКА ПОСЕТИТЕЛИ
		bundle.archive		= new UIArchiveActivityView({ datasetsManager, ladgerManager, equipmentsManager }) 			//ВКЛАДКА ОБЪЕКТЫ
		bundle.objsBox 				= new UISchemesActivityView() 			//ВКЛАДКА СХЕМЫ
		bundle.equipmentsBox 		= new UIEquipmentsActivityView() 		//ВКЛАДКА Объекты
		bundle.UINavigationDrawer	= new UINavigationDrawer()

	
		
		_UIActivityBarController.addScreen(bundle.objsBox.element)
		//_UIActivityBarController.addScreen(bundle.dashBoard.element)
		_UIActivityBarController.addScreen(bundle.equipmentsBox.element)
		// _UIActivityBarController.addScreen(bundle.UI_VisitorBox.element)
		_UIActivityBarController.addScreen(bundle.archive.element)
  		_UIActivityBarController.addScreen(bundle.UIUsersActivityView.element)
  		//_UIActivityBarController.addScreen(bundle.UI_SettingBox.element)

  		let _UIActivityBar =  bundle.UI_Head = new UIActivityBar(); //createHeader()

		bundle.Page = new UI_MainWrap()

		bundle.Page.appendChild(bundle.UI_Head.element)
		bundle.Page.appendChild(_UIActivityBarController.element)
		bundle.Page.appendChild(bundle.UINavigationDrawer.element)

		bundle.UINavigationDrawer.init([
			GRes.Navigation.userprofile, 
			GRes.Navigation.dataline,
			GRes.Navigation.application,
			GRes.Navigation.feedback, 
			GRes.Navigation.about, 
			GRes.Navigation.logout,
			//GRes.Navigation.affiliate, 
			//GRes.Navigation.close //only for Windows App
		])

		bundle.UI_ObjectAreaTopMenu 		= bundle.objsBox.UI_ObjectAreaTopMenu
		bundle.UI_ArchiveTopMenu			= bundle.archive.archiveTopMenu
		bundle.schemeArea 					= bundle.objsBox.schemeArea
		bundle.UI_DialogInput 				= bundle.objsBox.UI_DialogInput
		bundle.objsList 					= bundle.objsBox.objsList
		bundle.dataSets						= bundle.archive.dataSets
		bundle.rightPanel 					= bundle.objsBox.UI_ObjectRightPanel
		bundle.UI_UserTyping 				= bundle.objsBox.UI_UserTyping

		bundle.UI_Head.onnavigate = (e) => {
			if (!bundle.UINavigationDrawer.visible) bundle.UINavigationDrawer.show()
			else bundle.UINavigationDrawer.hide()
  		}
		bundle.UI_Head.onabout = (e) => {
			_UIActivityBarController.select(-1)
			bundle.UI_Head.select(-1)
  		}
		bundle.screen = (index) => {
			_UIActivityBarController.select(index-1)
			bundle.UI_Head.select(index)
		}
		bundle.getScreen = ()=>{
			return _UIActivityBarController.history.length ? _UIActivityBarController.history[0] : null
		}

		bundle.previousScreen = function() {
			let index = _UIActivityBarController.previous()
			bundle.UI_Head.select(index)
		}

		bundle.setCurrentUnit = function(unit){
			bundle.dashBoard.setText(unit)
		}
		bundle.setDataLines = function(_lines){
			bundle.dashBoard.setDataLines(_lines)
		}
		bundle.setIVersion = function(_ver){
				//bundle.UI_SettingBox.setAccess(user.admin)
				//bundle.UIUsersActivityView.setAccess(user.admin)
		}
		bundle.hideDialogLicenseUpgrade = function(){
			if (bundle.licenseUpgradeForm instanceof UIReduceDialogView) {	
				bundle.licenseUpgradeForm.hide()
				_UIActivityBarController.reduce(false)
			}
		}
		bundle.addUpgradeMenuItem = function() {
			bundle.UI_Head.addUpgradeItem()
		}
		bundle.removeUpgradeMenuItem = function() {
			bundle.UI_Head.removeUpgradeItem()
		}
		bundle.addAffiliateMenuItem = function() {
			bundle.UI_Head.addAffiliateItem()
		}
		bundle.removeAffiliateMenuItem = function() {
			bundle.UI_Head.removeAffiliateItem()
		}
		bundle.createDialogLicenseUpgrade = function(lic){
			if (!(bundle.licenseUpgradeForm instanceof UIReduceDialogView)) {	
				bundle.licenseUpgradeForm = new UIReduceDialogView() 
				bundle.licenseUpgradeForm.onclose = () => {
					bundle.licenseUpgradeForm.hide()
					_UIActivityBarController.reduce(false)
				}
				bundle.licenseUpgradeForm.onorders = () => {
					bundle.emit("orders", true)
				}
				bundle.Page.appendChild(bundle.licenseUpgradeForm.element)
			}

			bundle.licenseUpgradeForm.setData(lic) 
			bundle.licenseUpgradeForm.show() 
			
			_UIActivityBarController.reduce(true)	
			return bundle.licenseUpgradeForm
		}
	bundle.setCurrentUser = function(user){
		bundle.UI_Head.setUser(user)
		//bundle.UI_SettingBox.setAccess(user.admin)
		bundle.UIUsersActivityView.setAccess(user.admin)
		// bundle.UIArchiveActivityView.setAccess(user.admin)f
		bundle.UINavigationDrawer.setData(user)
	}
	bundle.clearCurrentUser = function(){
		_UIActivityBar.setUser({})
	}
	bundle.setArchiveFilterData = function(data){
		// bundle.UIArchiveActivityView.setFilterData(data)
	}
	bundle.clearInterface = function(){
		bundle.setTitle(GRes.App.name, false)
		bundle.clearCurrentUser()
		// bundle.UI_VisitorBox.clear()
		bundle.UIUsersActivityView.clear()
		bundle.objsBox.clear()

		_UIActivityBar.onabout()
	}
	bundle.initWindowEvent()
}

setTitle(s,blink) {
	let bundle = this
	if (bundle.windowFocusTimer != null) {
		clearInterval(bundle.windowFocusTimer)
		bundle.windowFocusTimer = null
	}
	if(blink){
		var i=0, show = ['****',s]
		bundle.windowFocusTimer = setInterval(()=>{
			document.title = show[i++ % 2]
		}, 1000)
	} else {
		document.title = s
	}	
	return true  
}
initWindowEvent(){
		let bundle = this
		window.onfocus  = ()=>{
			bundle.__onfocus = true
			bundle.emit("focus", true)
		}
		window.onblur = ()=>{
			bundle.__onfocus = false
			bundle.emit("focus", false)
	}
	document.body.oncontextmenu = e => {
		//if (e.target.getAttribute("data-clipboard-enable")) return
		//else e.preventDefault()
	}
	document.body.onclick = e => {
		let navigationDrawer = bundle.UINavigationDrawer
		let applicationHead = bundle.UI_Head

		if (navigationDrawer.visible
			&& navigationDrawer.element.compareDocumentPosition(e.target) !== 0
			&& navigationDrawer.element.compareDocumentPosition(e.target) !== 20
			&& applicationHead.element.compareDocumentPosition(e.target) !== 20 ) navigationDrawer.hide()
	}
	document.addEventListener("keydown", e => {
		if (e.code == 'Escape') {
			bundle.emit("hotkey.escape", null)
			return
		}

		if (e.ctrlKey) {
			//if (e.code !== 'Control') console.log("HOT_KEY_CODE = ", e.code)
			switch (e.code) {
				case 'KeyQ':
					return true
					//e.preventDefault()
					//bundle.emit("dialog.think", null)
				break
				case 'KeyD':
					return true
					//e.preventDefault()
					//bundle.emit("dialog.open", null)
				break
				case 'KeyL':
					return true
					//e.preventDefault()
					//bundle.emit("dialog.left", null)
				break
				case 'KeyB':
					return true
					//e.preventDefault()
					//bundle.emit("visitor.blocked", null)
				break
				case 'KeyX':
					return true
					//e.preventDefault()
					//bundle.emit("dialog.transfer", null)
				break
				case 'KeyI':
					return true
					//e.preventDefault()
					//bundle.emit("dialog.resend", null)
				break
				case 'ArrowUp':
					e.preventDefault()
					bundle.emit("hotkey.arrowUp", null)
				break
				case 'ArrowDown':
					e.preventDefault()
					bundle.emit("hotkey.arrowDown", null)
				break	
				default:
				break	
			}
		}
	})
}
}

class UI_MainWrap{
	constructor() {
	 let UI_Element_Bound = document.createElement("div");
		 UI_Element_Bound.classList.add("page__wrapper");
	   return UI_Element_Bound;
	}
};