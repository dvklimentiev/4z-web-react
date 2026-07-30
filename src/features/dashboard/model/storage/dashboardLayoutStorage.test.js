import { beforeEach, describe, expect, test } from 'vitest'
import DashboardLayout from '../data/DashboardLayout'
import {
  getDashboardLayout,
  resetDashboardLayout,
  saveDashboardLayout,
} from './dashboardLayoutStorage'
import {
  resetSystemState,
  updateSystemState,
} from '../../../../shared/lib/systemState'

function createMemoryStorage() {
  const values = new Map()

  return {
    getItem(key) {
      return values.get(String(key)) ?? null
    },

    setItem(key, value) {
      values.set(String(key), String(value))
    },

    removeItem(key) {
      values.delete(String(key))
    },
  }
}

beforeEach(() => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: createMemoryStorage(),
  })

  resetSystemState()
})

describe('Dashboard layout storage', () => {
  test('сохраняет и восстанавливает макет', () => {
    const layout = new DashboardLayout({
      id: 'layout-1',
      unitId: 1,
      widgets: [
        {
          id: 'widget-1',
          type: 'scheme-list',
          position: { x: 1, y: 2 },
          size: '2x1',
          settings: {
            schemeIds: [12, 18],
          },
        },
      ],
    })

    saveDashboardLayout(layout)

    const restored = getDashboardLayout(1)

    expect(restored).toBeInstanceOf(DashboardLayout)
    expect(restored.id).toBe('layout-1')
    expect(restored.widgets[0].position).toEqual({ x: 1, y: 2 })
    expect(restored.widgets[0].size.value).toBe('2x1')
    expect(restored.widgets[0].settings.schemeIds).toEqual([12, 18])
  })

  test('разделяет макеты разных подразделений', () => {
    saveDashboardLayout(new DashboardLayout({ id: 'layout-1', unitId: 1 }))
    saveDashboardLayout(new DashboardLayout({ id: 'layout-2', unitId: 2 }))

    expect(getDashboardLayout(1).id).toBe('layout-1')
    expect(getDashboardLayout(2).id).toBe('layout-2')
  })

  test('сбрасывает только макет указанного подразделения', () => {
    saveDashboardLayout(new DashboardLayout({ id: 'layout-1', unitId: 1 }))
    saveDashboardLayout(new DashboardLayout({ id: 'layout-2', unitId: 2 }))

    const emptyLayout = resetDashboardLayout(1)

    expect(emptyLayout).toBeInstanceOf(DashboardLayout)
    expect(emptyLayout.id).toBeNull()
    expect(emptyLayout.unitId).toBe(1)
    expect(emptyLayout.widgets).toEqual([])

    expect(getDashboardLayout(1).id).toBeNull()
    expect(getDashboardLayout(2).id).toBe('layout-2')
  })

  test('возвращает пустой макет при повреждённых данных', () => {
    updateSystemState((state) => ({
      ...state,

      dashboard: {
        ...state.dashboard,

        layoutsByUnitId: {
          ...state.dashboard.layoutsByUnitId,

          1: {
            id: 'broken-layout',
            unitId: 1,
            widgets: [
              {
                id: 'broken-widget',
                type: 'scheme-list',
                size: '3x3',
              },
            ],
          },
        },
      },
    }))

    const restored = getDashboardLayout(1)

    expect(restored).toBeInstanceOf(DashboardLayout)
    expect(restored.id).toBeNull()
    expect(restored.unitId).toBe(1)
    expect(restored.widgets).toEqual([])
  })
})
