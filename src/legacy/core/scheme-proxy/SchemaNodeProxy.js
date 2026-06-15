import SchemaProxyIncomingItem from './SchemaProxyIncomingItem'
import SchemaProxyOutgoingItem from './SchemaProxyOutgoingItem'

export default class SchemaNodeProxy {
    constructor(a) {
        this.name = null
        this.incoming = []
        this.outgoing = []
        Object.seal(this)
        
        if (typeof a == "string") {
            this.name = a
        } else if (typeof a == "object") {
            this.data = a
        }
    }
    get json() {
        return JSON.stringify(this)
    }
    push(it) {
        if (it instanceof SchemaProxyIncomingItem) this.incoming.push(it)
        else if (it instanceof SchemaProxyOutgoingItem) this.outgoing.push(it)
    }
    get data() {
        return {
            name: this.name,
            incoming: this.incoming.reduce((res, it) => {res.push(it.data); return res}, []),
            outgoing: this.outgoing.reduce((res, it) => {res.push(it.data); return res}, [])
        }
    }
    set data(obj) {
        let bundle = this
        if (obj instanceof Object) {
            if ("name" in obj && typeof obj.name == "string") bundle.name = obj.name
            if ("incoming" in obj && obj.incoming instanceof Array) obj.incoming.forEach(it => bundle.push(new SchemaProxyIncomingItem(it)))
            if ("outgoing" in obj && obj.outgoing instanceof Array) obj.outgoing.forEach(it => bundle.push(new SchemaProxyOutgoingItem(it)))
        }
    }
}