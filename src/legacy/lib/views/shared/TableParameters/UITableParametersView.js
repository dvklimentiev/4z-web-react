import GRes from 'GRes'
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import UITableParametersItem from './UITableParametersItem.js'
import UITable from "UIKit/Table"

import './main.scss'

export default class UITableParametersView {
	constructor(fields) {
		let _bound = this
		let _events = new EventEmitter()
		_bound.on = function(event, listener) { _events.on(event, listener); }
		_bound.emit = function(event, data) { _events.emit(event, data); }
		_bound.on("select", e => {  /* ... */ })

		_bound.rows = []
		_bound.element = UITable.create(GRes.parametersTable)
		_bound.element.classList.add("overview-list")
		_bound.element.on("sort", (e) => {
			_bound.sort(e)
		})
		if (fields instanceof Object) Object.keys(fields).forEach((it, _index) => {
			let _tabRow = new UITableParametersItem(fields[it])
			_tabRow.onclick = function(e){ 
				_bound.emit("select", {index: _index, type: _tabRow.type, value: _tabRow.value})
			}
			_bound.rows.push(_tabRow)
			_bound.fill()
		})
	}
	set isEditable(value) {
		let _bound = this
		if (value === true) { _bound.element.classList.add("__editable"); } 
		else if (value === false) { _bound.element.classList.remove("__editable"); } 
	}
	get isEditable() {
		return _bound.element.classList.contains("__editable")
	}
	set data(_data){
		let _bound = this
		Object.keys(_data).forEach(key=>{
		  if (_bound.field(key) instanceof UITableParametersItem) { 
			/*if (_data[key] == null || typeof _data[key] == "undefined" 
			|| (typeof _data[key] == "string" && _data[key] == "") 
			|| (typeof _data[key] == "number" && _data[key] == 0)) _bound.field(key).isVisible = false*/
			_bound.field(key).value = _data[key]
		  }
		})
	}
	field(name){
		let result = null
		this.rows.forEach(_row => {
			if(_row.meta.name == name) result = _row
		})
		return result
	}
	removeRows(){
		this.rows.forEach(_row => {
			if(_row.element instanceof HTMLElement) _row.element.remove()
		})
	}
	clear(){
		this.removeRows()
		this.rows=[]
	}
	fill(){
		let _bound = this
		_bound.rows.forEach(row => {
			_bound.element.addRow(row.element)
		})
	}
	sort(e){
	  if (!(e instanceof Object)) return
	  	let _bound = this
	  	
			let _index = e instanceof Object && typeof e.index === 'number' ? e.index : 0
			let _arrRows = _bound.rows
			if (e.value === 'down'){
				_arrRows.sort((rowA, rowB) => rowA.cells[_index].val() > rowB.cells[_index].val() ? 1 : -1)
			} else if (e.value === 'up') {
				_arrRows.sort((rowA, rowB) => rowA.cells[_index].val() < rowB.cells[_index].val() ? 1 : -1)
			}
		_bound.rows = _arrRows
		_bound.fill()
	}
}