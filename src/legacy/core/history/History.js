export default class History {
	constructor(data){
		this.meta = Object.assign({},data);
		this.meta.timeopen = new Date();
	}; 
	clear(){
		this.meta = undefined;
	};
	get IPv4() {
		return this.meta ? this.meta.IPv4 || null : null;
	};
	getState(){
		let res = false
			if (this.meta!==undefined) res = this.meta.state
		return res 
	}
	offline(){
		if (this.meta!==undefined) {
			this.meta.state = false
			this.meta.timeclose = new Date()
		}
	}
	online(){
		if (this.meta!==undefined) this.meta.state = true;
	}
}