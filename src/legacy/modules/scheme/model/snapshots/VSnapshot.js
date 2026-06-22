export default class VSnapshot {
    constructor() {
        let bundle = this
        bundle.object = {}
    }
    static from(nodes) {
        if (!(nodes instanceof Array)) throw new Error('Illigal \'nodes\' parameter. Expected Array<UIChartNode>')
        let bundle = this

        let snapshot = new bundle()
        snapshot.object = nodes.reduce((acc, it) => { acc[it.id] = structuredClone(it.model); return acc }, {})
        return snapshot
    }
    
}