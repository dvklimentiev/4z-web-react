import VCommandTypes from './VCommandTypes.js'
import VCommandStates from './VCommandStates.js'
import StringBuilder from 'Helpers/StringBuilder.js'
import VSnapshot from '../snapshots/VSnapshot.js'


export default class VCommand {
    constructor(type) {
        let bundle = this
        bundle.type = type
        bundle.state = VCommandStates.STATE_PENDING
        bundle.nodes = []
        bundle._attr = null
        bundle._err = null

        bundle.__stateStart = null
        bundle.__stateFinish = null
    }
    get isBeginning() {
        let bundle = this
        return bundle.state == VCommandStates.STATE_BEGINNING
    }
    get isCommitted() {
        let bundle = this
        return bundle.state == VCommandStates.STATE_COMMITTED
    }
    get isError() {
        let bundle = this
        return bundle.state == VCommandStates.STATE_ERROR
    }
    get attributes() {
        let bundle = this
        return bundle._attr instanceof Array && bundle._attr.length > 0 ? bundle._attr : null
    } 
    begin() {
        let bundle = this
        if (arguments.length == 0) throw new Error('Invalid number of arguments')
        let args = Array.from(arguments)
        bundle.nodes = args.shift()
        
        if (!(bundle.nodes instanceof Array)) throw new Error('Invalid \'nodes\' properties. Expected Array<UIChartNode>')

        if (args.length > 0) bundle._attr = args 
        else bundle._attr = null

        bundle.__stateStart = VSnapshot.from(bundle.nodes) 
        bundle.state = VCommandStates.STATE_BEGINNING
    }
    commit() {
        let bundle = this
        bundle.__stateFinish = VSnapshot.from(bundle.nodes) 
        console.log("COMMITED ... DIFF", Object.diff(bundle.__stateStart.object, bundle.__stateFinish.object))
        bundle.state = VCommandStates.STATE_COMMITTED
    }
    cancel() {
        let bundle = this
        bundle.state = VCommandStates.STATE_CANCELLED
    }
    rolback() {
        let bundle = this
        bundle.state = VCommandStates.STATE_ROLLBACK
    }
    in(node) {
        let bundle = this
        return bundle.nodes.includes(node)
    }
    notIn(node) {
        let bundle = this
        return !bundle.nodes.includes(node)
    }
    error(err){
        let bundle = this
        bundle.state = VCommandStates.STATE_ERROR
        bundle._err = err 
    }
    toString() {
        let bundle = this
        let sb = new StringBuilder()
        sb.append(bundle.type, " [")
        bundle.nodes.forEach(it => {
            sb.append(it.name, " ")
        })
        sb.append("] ")
        if (bundle._attr instanceof Array) 
            bundle._attr.forEach(it => {
                sb.append(it == null ? "null" : it.toString(), " ")
            })
            
        return sb.toString()
    }
}