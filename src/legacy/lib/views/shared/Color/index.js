import GRes from 'GRes'

export default class UIColor{ 
	constructor(string){
		if (typeof string !== 'string') return
		let bundle = this
		if (!string.isColor()) return null
		else {
			bundle.color = string
		}
		return bundle
	}
	get normal () {
		return this.color
	}
	get light (){
		let _reg = /^\#(([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2}))$/i
		let _find = _reg.exec(this.color)
		return _find ? '#'+_find.slice(2).map(a=>{return Math.min(255, parseInt(a,16) + 40).toString(16);}).join('') : ''
	}
	static from(string){
		let _colors = Object.keys(GRes.App.style.colors)
		let _index = string.toLowerCase().charCodeAt(0) % _colors.length || 0
		let _color =  _colors[_index].isColor() ? _colors[_index] : "#999"
		return new this(_color)
	}
}