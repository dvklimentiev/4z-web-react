const MalfunctionState = Object.freeze({
  DETECTED: 'DETECTED',
  IN_PROGRESS: 'IN_PROGRESS',
  RESOLVED: 'RESOLVED',
  CLOSED: 'CLOSED',
})

export const MALFUNCTION_STATES = Object.freeze(Object.values(MalfunctionState))

export function isMalfunctionState(value) {
  return MALFUNCTION_STATES.includes(value)
}

export default MalfunctionState
