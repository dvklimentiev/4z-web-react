import GRes from 'GRes'
import PersistentWebSocketDelegate from './PersistentWebSocketDelegate.js'
import PersistentWebSocket from './PersistentWebSocket.js'
import AJWSQuery from './AJWSQuery.js'

export const wssConnection = new PersistentWebSocket(GRes.G.wss)
// wssConnection.setDelegate(new PersistentWebSocketDelegate())
export const ajwsx = new AJWSQuery(wssConnection)

