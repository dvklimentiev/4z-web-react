let authenticatedConnection = null

export function markConnectionAuthenticated(socket, mode, login) {
  authenticatedConnection = {
    socket,
    mode,
    login: login.trim(),
  }
}

export function isConnectionAuthenticated(socket, mode, login) {
  return Boolean(
    socket &&
    socket.readyState === 1 && // WebSocket.OPEN
    authenticatedConnection?.socket === socket &&
    authenticatedConnection.mode === mode &&
    authenticatedConnection.login === login.trim(),
  )
}

export function clearConnectionAuthentication() {
  authenticatedConnection = null
}
