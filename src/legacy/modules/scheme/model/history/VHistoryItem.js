import VSnapshot from "../snapshots/VSnapshot"
import VCommand from "../commands/VCommand"
import { v4 as UUID } from 'uuid'

import { VSNSuchElementException, VSIlligalValueException } from './VHistoryException.js'

export default class VHistoryItem {
    constructor(command) {
        let bundle = this
        bundle.uuid = (UUID()).substring(0,7)

        bundle.previous = null
        bundle.next = null

        bundle._snapshot = null 
        bundle._command = null


        bundle.command = command
        bundle.snapshot = VSnapshot.from(command.nodes)
    }
    get command() {
        return this._command
    }
    set command(val) {
        if (!(val instanceof VCommand)) throw new VSIlligalValueException('Illigal \'val\' parameter. Expected VCommand')
        this._command = val
    }
    get snapshot() {
        return this._snapshot
    }
    set snapshot(val) {
        if (!(val instanceof VSnapshot)) throw new VSIlligalValueException('Illigal \'val\' parameter. Expected VSnapshot')
        this._snapshot = val
    }
}