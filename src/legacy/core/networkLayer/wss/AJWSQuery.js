import { GMain } from "../../../helpers/ui/index.js"
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'

const DEFAULT_REQUEST_TIMEOUT = 15000

class AJRequest {
	constructor(type, data) {
		let _func = "func." + GMain.uniqid()
		this.listener = _func
		this.type = type
		this.data = data
	}
}

export default class AJWSQuery {
	constructor(ws) {
		let _bound = this
		_bound.ws = ws
		_bound.listeners = {}
		_bound.events = new EventEmitter()
		_bound._requestTimeout = DEFAULT_REQUEST_TIMEOUT
		_bound.on = function (event, listener) {
			_bound.events.on(event, listener)
		}
		_bound.emit = function (event, data) {
			_bound.events.emit(event, data)
		}
		_bound.on("response", function (_res) {
			if (typeof _bound.onresponse === "function") _bound.onresponse(_res)
		})
		_bound.onresponse = function (_res) {
			_bound.executeOnce(_res.listener, _res)
		}
	}
	executeOnce(_func, data) {
		if (typeof this.listeners[_func] === 'function') this.listeners[_func](data)
		delete this.listeners[_func]
	}
	query(type, data, callback) {
		let _bound = this
		let request = new AJRequest(type, data)

		_bound.request(request)
			.then(
				data => { if (typeof callback === "function") callback(data) },
				err => { if (typeof callback === "function") callback(err) })
	}
	queryWithTimeOut(type, data, timeout, callback) {
		let _bound = this
		let request = new AJRequest(type, data)

		_bound.requestWithTimeOut(request, timeout)
			.then(
				data => { if (typeof callback === "function") callback(data) },
				err => { if (typeof callback === "function") callback(err) })
	}
	requestWithTimeOut(request, timeout) {
		let _bound = this
		if (!(typeof timeout == "number" && timeout > 0)) timeout = _bound._requestTimeout
		return new Promise((resolve, reject) => {
			let responsedTimer = setTimeout(() => {
				delete _bound.listeners[request.listener]
				reject(null)
			}, timeout)

			_bound.listeners[request.listener] = data => {
				clearTimeout(responsedTimer)
				resolve(data)
			}

			_bound.ws.send(request)
		})
	}
	request(request) {
		let _bound = this
		return _bound.requestWithTimeOut(request, _bound._requestTimeout)
	}
	get isAvailable() {
		return this.ws.isAvailable
	}
}