import VTarget from './VTarget.js'

export default class VEvent {
  constructor(target, type, data) {
    let bound = this
    bound.target = target instanceof VTarget ? target : null
    bound.type = typeof type == 'string' ? type : null
    bound.data = data ? data : null
  }
}