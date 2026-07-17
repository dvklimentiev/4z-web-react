import { afterAll, describe, expect, test } from 'vitest'

const RUN_INTEGRATION = process.env.RUN_FEEDBACK_INTEGRATION === '1'
const UNIT_ID = Number(process.env.FEEDBACK_TEST_UNIT_ID ?? 1)
const runIfIntegration = RUN_INTEGRATION ? describe : describe.skip

let wssConnection = null

function createMemoryStorage() {
  const storage = new Map()

  return {
    getItem(key) {
      return storage.has(key) ? storage.get(key) : null
    },
    setItem(key, value) {
      storage.set(key, String(value))
    },
    removeItem(key) {
      storage.delete(key)
    },
    clear() {
      storage.clear()
    },
  }
}

function ensureBrowserLikeGlobals() {
  globalThis.window ??= globalThis
  globalThis.window.setTimeout ??= globalThis.setTimeout
  globalThis.window.clearTimeout ??= globalThis.clearTimeout
  globalThis.window.WebSocket ??= globalThis.WebSocket

  if (!globalThis.localStorage) {
    globalThis.localStorage = createMemoryStorage()
  }

  globalThis.window.localStorage ??= globalThis.localStorage
}

function toArray(data) {
  return Array.isArray(data) ? data : Object.values(data || {})
}

function logResponse(label, response) {
  console.group(`[feedback integration] ${label}`)
  console.log('raw:', response)
  console.log('has error:', Boolean(response?.error))
  console.log('responseData is array:', Array.isArray(response?.responseData))
  console.log('responseData count:', toArray(response?.responseData).length)
  console.log('first item:', toArray(response?.responseData)[0] ?? null)
  console.groupEnd()
}

afterAll(() => {
  if (!wssConnection) {
    return
  }

  wssConnection.reconnect = () => {}
  wssConnection.close()
})

runIfIntegration('feedback integration', () => {
  test(
    'loads equipments from real websocket api',
    async () => {
      ensureBrowserLikeGlobals()

      const request = {
        id: null,
        dateStart: null,
        dateFinish: null,
        unit: UNIT_ID,
        owned: null,
        search: null,
        page: 0,
      }

      const wss = await import('../../legacy/core/networkLayer/wss/index.js')
      wssConnection = wss.wssConnection

      const { wsQuery } = await import('../../shared/api/wsClient')
      const rawResponse = await wsQuery('equipments.find', request)

      logResponse('equipments.find raw response', rawResponse)

      if (rawResponse?.error) {
        console.error('[feedback integration] server error:', rawResponse.error)
      }

      expect(rawResponse?.error).toBeFalsy()
      expect(rawResponse?.responseData).toBeTruthy()

      const responseItems = toArray(rawResponse.responseData)

      expect(Array.isArray(responseItems)).toBe(true)

      const { fetchEquipments } = await import('../equipments/api/equipmentsApi')
      const equipments = await fetchEquipments(UNIT_ID)

      console.group('[feedback integration] fetchEquipments normalized result')
      console.log('is array:', Array.isArray(equipments))
      console.log('count:', equipments.length)
      console.log('first item:', equipments[0] ?? null)
      console.groupEnd()

      expect(Array.isArray(equipments)).toBe(true)
    },
    30000,
  )
})
