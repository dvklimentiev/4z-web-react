export default class SchemesDataSourse {
	constructor(data) {
		this.sourse = data
		this.search = null
	}
	getChildrens(id) {
		return this.sourse.filter(it => { return it.parent == id })
	}
	tree(id) {
		return this.getChildrens(id).reduce((res, it) => {
			return res.concat(this.tree(it))
		}, [id])
	}
	get indecies() {
		return Object.keys(this.sourse)
			.filter(a => {
				if (typeof this.search == "string" && this.search.length) {
					return ~this.sourse[a].name.toLowerCase().indexOf(this.search.toLowerCase())
				} else {
					return true
				}
			})
			.sort((a, b) => {
				let rateA = this.sourse[a] ? (new Date(this.sourse[a].time)).getTime() : 0
				let rateB = this.sourse[b] ? (new Date(this.sourse[b].time)).getTime() : 0
				return rateB - rateA
			})
	}
	get count() {
		return this.indecies.length || 0
	}
	get indeciesAtRate() {
		return this.indecies.sort((a, b) => {
			let rateA = this.sourse[a] ? this.sourse[a].rate : 0
			let rateB = this.sourse[b] ? this.sourse[b].rate : 0
			return rateB - rateA
		})
	}
	getPositionAt(val) {
		return this.indecies.indexOf(val.toString())
	}
	getRowAt(position) {
		return this.sourse[position]
	}
}
