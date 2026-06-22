import Enum from 'Lib/enum'

const VCommandTypes = new (class extends Enum {
  constructor() {
    super()
    this.COMMAND_EMPTY          =   "EMPTY"
    this.COMMAND_RESIZE         =   "NODE_RESIZE"
    this.COMMAND_MOVE           =   "NODE_MOVE"
    this.COMMAND_REMOVE         =   "NODE_REMOVE"
    this.COMMAND_SELECT_ONCE    =   "SELECT_ONCE"
    this.COMMAND_SELECT         =   "SELECT"
    this.COMMAND_UNSELECT       =   "UNSELECT"
    this.COMMAND_ADD            =   "NODE_ADD"
    this.COMMAND_PASTE          =   "SCHEME_PAST"
    this.COMMAND_RENAME         =   "NODE_RENAME"
    this.COMMAND_PARAMETER_SET  =   "NODE_PARAMETER_SET"
    this.COMMAND_FRAME_SET      =   "NODE_FRAME_SET"
    this.COMMAND_ALIGN          =   "NODES_ALIGN"
    this.COMMAND_DISTRIBUTE     =   "NODS_DISTRIBUTE"
    this.COMMAND_GROUP          =   "NODES_GROUP"
    this.COMMAND_UNGROUP        =   "NODES_UNGROUP"
    this.COMMAND_SAVE           =   "SCHEME_SAVE"   
    Object.freeze(this)
  }
})()
export default VCommandTypes