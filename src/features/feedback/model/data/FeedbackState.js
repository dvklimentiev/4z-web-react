import Enum from 'Lib/enum'

const FeedbackState = new (class extends Enum {
  constructor() {
    super()
    ;((this.OPEN = 'OPEN'), // Ticket created, awaiting triage
      (this.ASSIGNED = 'ASSIGNED'), // Assigned to an agent
      (this.IN_PROGRESS = 'IN_PROGRESS'), // Agent is actively working on it
      (this.PENDING_CUSTOMER = 'PENDING_CUSTOMER'), // Waiting for user reply
      (this.RESOLVED = 'RESOLVED'), // Solution provided, awaiting verification
      (this.CLOSED = 'CLOSED')) // Finalized, no further action possible
    Object.freeze(this)
  }
})()

export default FeedbackState
