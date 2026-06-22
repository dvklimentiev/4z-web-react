import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import VFrame from '../VFrame.js'

import VCommand from "./VCommand"
import VCommandTypes from "./VCommandTypes.js"
import VCommandStates from "./VCommandStates.js"
import VSnapshot from "../snapshots/VSnapshot.js"
import VHistoryManager from "../history/VHistoryManager.js"
import VHistoryItem from '../history/VHistoryItem.js'

import { VCommandIlligalValueException } from './VCommandException.js'
import { VHistoryWrongStructureItemException } from '../history/VHistoryException.js'
import UIChartNode from '../../view/Elements/UIChartNode.js'

export default class VCommandExecutor extends EventEmitter {
    constructor(context) {
        super()
        let bundle = this
        bundle.context = context
    }
    execute(cmd) {
        let bundle = this
        let context = bundle.context
        
        if (!(cmd instanceof VCommand)) throw new Error('The parameter passed is not a command')
        if (cmd.state != VCommandStates.STATE_BEGINNING && cmd.state != VCommandStates.STATE_ROLLBACK)
            throw new Error('The command is not beginning or rollback')
        
        if (
            cmd.state != VCommandStates.STATE_ROLLBACK &&
            cmd.type != VCommandTypes.COMMAND_SELECT_ONCE &&
            cmd.type != VCommandTypes.COMMAND_SELECT
        ) 
        {
            let history = context.history
            let historyItem = new VHistoryItem(cmd)
            if (history instanceof VHistoryManager) history.push(historyItem)
        }

        
        switch(cmd.type) {
            case VCommandTypes.COMMAND_SELECT_ONCE:
            case VCommandTypes.COMMAND_SELECT:    
                try {
                    cmd.state = VCommandStates.STATE_EXECUTING
                    context.unselectAll()
                    context.select(cmd.nodes)
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                }                 
                return cmd  

            case VCommandTypes.COMMAND_ALIGN:
                try {
                    if(!cmd.attributes) throw new Error(`Invalid attributes on command: ${cmd.type}`)
                    cmd.state = VCommandStates.STATE_EXECUTING
                    context.align(cmd.nodes, cmd.attributes[0])
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                }
                return cmd  

            case VCommandTypes.COMMAND_DISTRIBUTE:
                try {
                    if(!cmd.attributes) throw new Error(`Invalid attributes on command: ${cmd.type}`)
                    cmd.state = VCommandStates.STATE_EXECUTING
                    context.distribute(cmd.nodes, cmd.attributes[0])
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                } 
                return cmd

            case VCommandTypes.COMMAND_ADD:                   
                try {
                    console.log("ADD_NODES", cmd) 
                    context.addNodes(cmd.nodes)
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                }     
                return cmd

            case VCommandTypes.COMMAND_GROUP:
                try {    
                    console.log("COMMAND_GROUP", cmd)
                    context.group(cmd.nodes)
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                }
                return cmd    

            case VCommandTypes.COMMAND_UNGROUP:
                try {
                    console.log("COMMAND_UNGROUP", cmd)
                    context.ungroup(cmd.nodes)
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                }
                return cmd

            
            case VCommandTypes.COMMAND_PARAMETER_SET:
                try {
                    context.setNodesParameters(cmd.nodes, cmd.attributes[0])
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                }
                return cmd
            
            case VCommandTypes.COMMAND_REMOVE:
                console.log("COMMAND_REMOVE", cmd)
                return cmd

            case VCommandTypes.COMMAND_MOVE:
                console.log("COMMAND_MOVE", cmd)
                try {
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                }
                return cmd
            case VCommandTypes.COMMAND_RESIZE:
                console.log("COMMAND_RESIZE", cmd)
                try {
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                }
                return cmd
            case VCommandTypes.COMMAND_FRAME_SET:
                try {
                    context.setNodesFrame(cmd.nodes, cmd.attributes[0])
                    cmd.commit()
                } catch (err) {
                    cmd.error(err)                   
                }
                return cmd
            case VCommandTypes.COMMAND_SAVE:

            case VCommandTypes.COMMAND_UNSELECT:

            default:
            return cmd    
        }   
    }
    rollback(historyItem) {
        console.log("ROLLBACK = ", historyItem)
        if (!(historyItem instanceof VHistoryItem)) throw new VCommandIlligalValueException('Illigal \'historyItem\' parameter. Expected VhistoryItem')
        let bundle = this
        let context = bundle.context
        let snapshot = historyItem.snapshot
        let command = historyItem.command
        let nodes = snapshot.object

        if (!(snapshot instanceof VSnapshot)) throw new VHistoryWrongStructureItemException('snapshot attribute is not VSnapshot')
        if (!(command instanceof VCommand)) throw new VHistoryWrongStructureItemException('command attribute is not VCommand')            
        
        switch(command.type) {
            case VCommandTypes.COMMAND_ADD:
                Object.keys(nodes).forEach(id => {
                    let node = context.getNode(id)
                    if( node instanceof UIChartNode ) context.removeNodes([node])
                })
            break
            case VCommandTypes.COMMAND_PARAMETER_SET:
                Object.keys(nodes).forEach(id => {
                    let _node = snapshot.object[id]
                    let node = context.getNode(id)
                    if( node instanceof UIChartNode ) {
                        if (_node.parameters instanceof Object) node.parameters = _node.parameters 
                    }
                })
            break    
            default:
                Object.keys(nodes).forEach(id => {
                    let _node = snapshot.object[id]
                    let node = context.getNode(id)
                    if( node instanceof UIChartNode ) {
                        if (_node.frame) node.frame = VFrame.from(_node.frame) 
                    }
                })
        }    
        
        command.rolback()
    }
}