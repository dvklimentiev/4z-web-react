export default class Dataset {
	constructor() {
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
		this.proxy			= null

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
			proxy: this.proxy,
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
}
