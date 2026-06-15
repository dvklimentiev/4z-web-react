export default class Scheme {
	constructor(data) {
		this.id 			= null
		this.parent 		= null
		this.name			= null
		this.unit			= null
		this.create			= null
		this.update			= null
		this.author			= null
		this.author_name	= null
		this.author_email	= null
		this.author_job		= null
		this.description	= null
		this.model			= null
		this.proxy			= null

		if (data instanceof Object) this.data = data
		Object.seal(this)
	}
	get profile() {
		return {
			name: this.name,
			description: this.description
		}
	}
	get attr() {
		return {
			parent: this.parent,
			name: this.name,
			unit: this.unit,
			author: this.author,
			description: this.description,
			data: JSON.stringify(this.model),
			proxy: JSON.stringify(this.proxy),
		}
	}
	get meta() {
		return {
			create:	this.create,
			update: this.update,
			author: this.author,
			author_name: this.author_name,
			author_email: this.author_email,
			author_job: this.author_job,
		}
	}
	get data() {
		return Object.assign({ id: this.id }, this.attr, this.meta)
	}
	set data(value) {
		if (!isNaN(parseInt(value.id))) this.id = parseInt(value.id)
		if (!isNaN(parseInt(value.parent))) this.parent = parseInt(value.parent)
		if (!isNaN(parseInt(value.unit))) this.unit = parseInt(value.unit)
		if (typeof value.name == "string") this.name = value.name
		if (typeof value.description == "string") this.description = value.description
		if (value.data instanceof Object) this.model = value.data 
		else if (typeof value.data == "string") this.model = JSON.parse(value.data)
		if (value.proxy instanceof Object) this.proxy = value.proxy
		else if (typeof value.proxy == "string") this.proxy = JSON.parse(value.proxy)
		if (typeof value.create == "string") this.create = value.create
		if (typeof value.update == "string") this.update = value.update
		if (typeof value.author == "number") this.author = value.author_id
		if (typeof value.author_name == "string") this.author_name = value.author_name
		if (typeof value.author_email == "string") this.author_email = value.author_email
		if (typeof value.author_job == "string") this.author_job = value.author_job
	}
}
