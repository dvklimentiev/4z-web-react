import GRes from 'GRes'
import UIUserFormView from "UIKit/UserFormView/UIUserFormView.js"
import UITabBar from "UIKit/TabBar/UITabBar.js"
import UITabBarButton from "UIKit/TabBar/UITabBarButton.js"
import UITopHeaderView from  "UIKit/TopHeaderView"
import UIEventsFilterForm from 'UI/event/EventsFilterForm'
import Preferences from 'Lib/preferences/index.js'
import UITableParametersView from 'UIKit/TableParameters/UITableParametersView.js'
import UITableSensorParametersView from 'UI/sensor/TableSensorParameters/UITableSensorParametersView.js'
import UITableEventsLogView from 'UI/event/TableEventsLog/UITableEventsLogVIew.js'
import { GDate } from '@/helpers/ui/index.js'

import "./main.scss"

export default class UISensorDetailAreaView extends UIUserFormView {
	constructor(data){
		super()
		let _bound = this
		let header = new UITopHeaderView()
		_bound.header.addSubView(header)
	
		_bound.container = document.createElement("div")
		_bound.container.classList.add("gwf_form-body-container")

		let controlSection  = document.createElement("div")
			controlSection.classList.add("gwf_form-device--control-section")
		let statusPanel = document.createElement("div")
			statusPanel.classList.add("gwf_form-device--status-pane")
		let commandPanel = document.createElement("div")
			commandPanel.classList.add("gwf_form-device--command-pane")
		
		let tabBarPane = document.createElement("div")
			tabBarPane.classList.add("gwf_form-device--status-pane")

		_bound.tabBar = new UITabBar(4)
		let button1 = new UITabBarButton(GRes.Sensor.detail.tabs.overview[Preferences.G_LOC])
		let button2 = new UITabBarButton(GRes.Sensor.detail.tabs.options[Preferences.G_LOC])
		let button3 = new UITabBarButton(GRes.Sensor.detail.tabs.parameters[Preferences.G_LOC])
		let button4 = new UITabBarButton(GRes.Sensor.detail.tabs.events[Preferences.G_LOC])
			
		_bound.tabBar.getItem(0).addSubView(button1)
		_bound.tabBar.getItem(1).addSubView(button2)
		_bound.tabBar.getItem(2).addSubView(button3)
		_bound.tabBar.getItem(3).addSubView(button4)
		
		let tabFrame = document.createElement("div")
			tabFrame.classList.add("gwf_form--tab-frame")
		
		let tabOptions = document.createElement("div")
			tabOptions.classList.add("gwf_form--tab-item")
			tabOptions.classList.add("__options")
			tabOptions.classList.add("__visible")
			
		let tabEvents = document.createElement("div")
			tabEvents.classList.add("gwf_form--tab-item")
			tabEvents.classList.add("__events")
			tabEvents.classList.add("__visible")

		let tabParams = document.createElement("div")
			tabParams.classList.add("gwf_form--tab-item")
			tabParams.classList.add("__events")
			tabParams.classList.add("__visible")

		let tabOwners = document.createElement("div")
			tabOwners.classList.add("gwf_form--tab-item")
			tabOwners.classList.add("__owners")
			tabOwners.classList.add("__visible")
		
		let tabGeneral = document.createElement("div")
			tabGeneral.classList.add("gwf_form--tab-item")
			tabGeneral.classList.add("__general")
			tabGeneral.classList.add("__visible")

		let eventsControlPane = document.createElement("div")
			eventsControlPane.classList.add("gwf_schedules-control-pane")
			
			_bound.frmEventsFilter = new UIEventsFilterForm()
			eventsControlPane.appendChild(_bound.frmEventsFilter.element)
	

	_bound.overview		= new UITableParametersView(GRes.Sensor.specification)
	_bound.options		= new UITableParametersView(GRes.Sensor.options)
	_bound.parameters	= new UITableSensorParametersView()
	_bound.events		= new UITableEventsLogView()
	_bound.options.isEditable = true

	tabGeneral.addSubView(_bound.overview)
	tabOptions.addSubView(_bound.options)
	tabEvents.appendChild(eventsControlPane)
	tabEvents.addSubView(_bound.events)	
	tabParams.addSubView(_bound.parameters)

	_bound.tabBar.on("select", (e)=>{ 
	  tabFrame.clear()
	   switch(e.index) {
		case 1: 
		 tabFrame.appendChild(tabOptions)
		break
		case 2: 
		  tabFrame.appendChild(tabParams)
		  _bound.parameters.beginRefresh()
		  _bound.emit('command.parameters.get', null)
		break
		case 3:
		  tabFrame.appendChild(tabEvents)
		  _bound.events.beginRefresh()
		  _bound.emit('command.events.get', null)
		break
		case 0: 
		default: 
		  tabFrame.appendChild(tabGeneral)
		break
		}
	})
		
	_bound.tabBar.select(0)

	tabBarPane.addSubView(_bound.tabBar)
	tabBarPane.appendChild(tabFrame)
	
		_bound.container.appendChild(tabBarPane)
			
		_bound.body.appendChild(_bound.container)
		_bound.footer.appendChild(commandPanel)
	
		_bound.events.on("select", _data => {
			_bound.emit("command.events.select", _data)
		})
		_bound.overview.on("select", _data => {
			if (_data && _data.type == "link") _bound.emit("command.link.select", _data)
			else if (_data && _data.type == "copy") _bound.emit("command.link.copy", _data)
		})
		_bound.options.on("select", _data => {
			//if (_data && _data.type == "link") _bound.emit("command.location.select", _data)
		})
		_bound.options.on("select", _data => {
			_bound.emit("command.options.select", _data)
		})

		_bound.frmEventsFilter.on("submit", event => {
			//_bound._filterData.data = event
			_bound.emit('command.events.get', event)
		})

		header.on("popto", e=>{
			_bound.emit("command.popto", null)
		})
		_bound.setCaption = val => {
			header.caption = val
		}

		_bound.body.classList.add("_h100-40")
		if (data instanceof Object) _bound.configure(data)
	}
	update(data){		
		let _bound = this
		let _deviceState = data.state
			_bound.configureState(_deviceState)
		_bound.configureOptions({
			name:			data.name,
			description:	data.description,
			location:		data.location
		})
	}
	configureEvents(events){
		let _bound = this
		_bound.events.data = events
		_bound.events.endRefresh()
	}
	configurePaired(data){
		let _bound = this
		_bound.paireds.data = data
		_bound.paireds.endRefresh()
	}
	configureParmeters(data){
		let _bound = this
		_bound.parameters.data = data
		_bound.parameters.endRefresh()
	}
	configureState(_data){
		let _bound = this
		_bound.networkIndicator.visible		= _data.isConnected
	}
	configureOptions(data) {
		
		let _bound = this
		_bound.setCaption(data.name)
		_bound.options.data = {
			num:			data.num,	
			name:			data.name,
			manufacturer:	data.manufacturer,
			firmware:		data.firmware,
		}
	}
	configure(data){
		let _bound = this
		_bound.index = data.id

		_bound.overview.data = {
			id: 			data.id,
			name:			data.name,
			address:		data.address,
			num:			data.num,
			apikey:			"lalalal",//APIKey(data.id, GRes.App.API),
			manufacturer:	data.manufacturer,
			firmware:		data.firmware,
			date_made:		(data.made) ? GDate.format(new Date(Date.parse(data.made))): "",
			date_distrib:   (data.distrib) ? GDate.format(new Date(Date.parse(data.distrib))) : "",
		}
		_bound.configureOptions({
			num:			data.num,	
			name:			data.name,
			manufacturer:	data.manufacturer,
			firmware:		data.firmware
		})
	}
}