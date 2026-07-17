import {
  getSystemState,
  updateSystemState,
} from '../../../../shared/lib/systemState'
import DashboardLayoutJSONDecoder from '../coder/DashboardLayoutJSONDecoder'
import DashboardLayoutJSONEncoder from '../coder/DashboardLayoutJSONEncoder'
import DashboardLayout from '../data/DashboardLayout'

function getUnitKey(unitId) {
  if (unitId === null || unitId === undefined) {
    throw new Error('Dashboard unitId is required.')
  }

  return String(unitId)
}

function getUserKey(userId) {
  if (userId === null || userId === undefined) {
    throw new Error('Dashboard userId is required.')
  }

  return String(userId)
}

function createEmptyDashboardLayout(unitId) {
  return new DashboardLayout({
    unitId,
    widgets: [],
  })
}

export function restoreDashboardLayout(savedLayout, unitId) {
  getUnitKey(unitId)

  if (!savedLayout) {
    return createEmptyDashboardLayout(unitId)
  }

  try {
    return DashboardLayoutJSONDecoder.parse(savedLayout)
  } catch {
    return createEmptyDashboardLayout(unitId)
  }
}

export function getDashboardLayout(userId, unitId) {
  const userKey = getUserKey(userId)
  const state = getSystemState()
  const savedLayout = state.dashboard.layoutsByUserId[userKey]

  return restoreDashboardLayout(savedLayout, unitId)
}

export function saveDashboardLayout(layout, userId) {
  const encodedLayout = DashboardLayoutJSONEncoder.default(layout)

  getUnitKey(layout.unitId)

  const userKey = getUserKey(userId)

  updateSystemState((state) => ({
    ...state,

    dashboard: {
      ...state.dashboard,

      layoutsByUserId: {
        ...state.dashboard.layoutsByUserId,
        [userKey]: encodedLayout,
      },
    },
  }))

  return layout
}

export function resetDashboardLayout(userId, unitId) {
  const userKey = getUserKey(userId)

  getUnitKey(unitId)

  updateSystemState((state) => {
    const layoutsByUserId = {
      ...state.dashboard.layoutsByUserId,
    }

    delete layoutsByUserId[userKey]

    return {
      ...state,

      dashboard: {
        ...state.dashboard,
        layoutsByUserId,
      },
    }
  })

  return createEmptyDashboardLayout(unitId)
}
