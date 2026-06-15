import PersistentWebSocketDelegate from "./PersistentWebSocketDelegate";

export default class PersistentWebSocket {
	constructor(options) {
		let _bound = this
		_bound.options = options
		_bound.socket = null
		_bound.delegate = null //delegate instanceof PersistentWebSocketDelegate ? delegate : null;
		_bound.keepAlive = false

		_bound.buildConnection()
	}
	setDelegate(delegate){
		let _bound = this
		_bound.delegate = delegate instanceof PersistentWebSocketDelegate ? delegate : null
	}
	/**
	 * Build a Connection to Gravity Server Application by a given settings
	*/
	buildConnection(){
		let _bound = this
		const SOCKET_URI = _bound.options.protocol + "://" + _bound.options.servername + ":" + _bound.options.port
	
		let socket = _bound.connectWebSocket(SOCKET_URI)
		
		socket.addEventListener("close", (e) => {
			if (socket) console.log('websocket disconnected.')
			if (_bound.delegate instanceof PersistentWebSocketDelegate) _bound.delegate.onClose(e)
			_bound.reconnect()
		})
		socket.addEventListener("error", (e) => {
			console.error('websocket error!')
		})
		socket.addEventListener("message", (message) => {
			let event = message.data != "" ? JSON.parse(message.data) : {}
			if (_bound.delegate instanceof PersistentWebSocketDelegate) _bound.delegate.onMessage(event)
		})
		socket.addEventListener("open", (e) => {
			if (socket) console.log('websocket is open.')
			if (_bound.delegate instanceof PersistentWebSocketDelegate) _bound.delegate.onOpen()
		})
		_bound.socket = socket
	}
	/**
	 * inits a websocket by a given url
	 */
	reconnect(){
		let _bound = this;
		setTimeout(()=>{			
			_bound.buildConnection();
		}, 10000);
	}
	/**
	 * inits a websocket by a given url, returned initialized websocket.
	 * @param url the websocket url to init
	 * @return {WebSocket}
	 */
	connectWebSocket(url) {
		return new WebSocket(url)
	}
	/**
	 * Sent data to Gravity Application Server
	 * @param {Any} data Sent dates
	 * @param {Function} callback Callback function
	 */
	send(data, callback){
		let _bound = this;

		if (_bound.socket instanceof WebSocket && _bound.socket.readyState === WebSocket.OPEN){
			_bound.socket.send(JSON.stringify(data));
		};
		if (typeof callback === 'function') callback (data);
	};
	/**
	 * Close connection
	 */
	close() {
		let _bound = this;
		this.keepAlive = false;
		if (_bound.socket instanceof WebSocket) {
			_bound.socket.close()
			_bound.socket = null
		}
	};
	get isAvailable() {
		let _bound = this
		return _bound.socket instanceof WebSocket && _bound.socket.readyState === WebSocket.OPEN
	}
	get isClosed() {
		let _bound = this
		return _bound.socket instanceof WebSocket && _bound.socket.readyState === WebSocket.CLOSED
	}

}
