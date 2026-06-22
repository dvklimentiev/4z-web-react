export default class StringBuilder {
    constructor() {
        this._items = []
    }
    append(value) {
        let bundle = this
        if(arguments.length > 0) {
            let _arr = Array.from(arguments)
            _arr.forEach(it => {
                if (typeof it != "string") throw new Error('Type error')
                bundle._items.push(it)
            })
        }
    }
    clear() {
        this._items.length = 0
    }
    toString () {
        return this._items.join("")
    }
}
