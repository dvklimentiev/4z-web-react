import SchemaNodeProxy from './SchemaNodeProxy'

export default class SchemaProxy {
    constructor(data) {
        this.nodes = {}
        
        Object.seal(this)
        this.data = data
    }
    includes(name){
        return name in this.nodes
    }
    get(name) {
        return this.includes(name) ? this.nodes[name] : null 
    }
    add(obj) {
        if (obj instanceof SchemaNodeProxy) {
            this.nodes[obj.name] = obj
            return obj
        } else return null
    } 
    getOrCreate(name) {
        if (this.includes(name)) {
            return this.get(name)
        } else {
            return this.add(new SchemaNodeProxy(name))
        }
    }
    delete(name) {
        if (this.includes(name)) delete this.nodes[name]
    }
    get data(){
        return Object.keys(this.nodes).reduce((res, key) => {
            res[key] = this.nodes[key].data
            return res}, {}) 
    }
    get keys(){
        return Object.keys(this.nodes)
    }
    get map(){
        let bundle = this
        let res = {}
		bundle.keys.forEach(name => {
			let node = bundle.get(name)
			node.incoming.forEach(it => {
				if (it.parameterId in res)  res[it.parameterId].push({node: name, parameter: it.parameter, value: null})
                else  res[it.parameterId] = [{node: name, parameter: it.parameter, value: null}]
			})
		})
        return res
    }
    set data(obj){
        let bundle =  this
        if (obj instanceof Object){
            Object.keys(obj).forEach(key => {
                bundle.nodes[key] = new SchemaNodeProxy(obj[key])
            })
        }
    }
    get isEmpty() {
        return Object.keys(this.nodes).length == 0
    }
    assign(obj){
        let bundle = this
        if (obj instanceof SchemaProxy) {
            Object.keys(obj.nodes).forEach(name => {
                bundle.nodes[name] = obj.nodes[name]
            })
        }
    }
}