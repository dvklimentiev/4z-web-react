import UIRefresher from "UIKit/Refresher"
import UITable from "UIKit/Table"
import UI_TableCertificateItem from './UITableCertificateItem.js'
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'

import './main.scss'

export default class UITableCertificatesListView {
	constructor(list) {
		
		let _bound = this
		let _events = new EventEmitter()
		_bound.on		= function(event, listener){ _events.on(event, listener) }
		_bound.emit	= function(event, data){ _events.emit(event, data) }
		_bound.on("select", _data => {
			/* ... */
		})
		_bound.rows = []
		_bound.element = UITable.create(list)
		_bound.element.classList.add("sertificates-list")
		_bound.element.on("sort", (e) => {
			_bound.sort(e)
		})
				
		_bound.refresher = new UIRefresher()
		_bound.refresher.beginRefresh()
		_bound.element.addSubView(_bound.refresher)
	}
	beginRefresh() {
		let _bound = this
		_bound.refresher.beginRefresh()
	} 
	endRefresh() {
		let _bound = this
		_bound.refresher.endRefresh()
	}
	set data(data){
		let _bound = this
		_bound.clear()

		if (data instanceof Object) Object.keys(data).forEach(it => {
			let _tabRow = new UI_TableCertificateItem(data[it])
			_tabRow.onselect = (e)=>{
				_bound.emit("select", data[it])
			}
			_tabRow.onremove = (e)=>{
				_bound.emit("remove", data[it])
			}
			_bound.rows.push(_tabRow)
			_bound.fill()
		})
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