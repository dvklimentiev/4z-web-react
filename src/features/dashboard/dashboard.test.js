import { describe, expect, test } from 'vitest'
import DashboardLayout from './model/data/DashboardLayout'
import DashboardWidgetConfig from './model/data/DashboardWidgetConfig'
import DashboardWidgetSize from './model/data/DashboardWidgetSize'
import DashboardLayoutJSONEncoder from './model/coder/DashboardLayoutJSONEncoder'
import DashboardLayoutJSONDecoder from './model/coder/DashboardLayoutJSONDecoder'

describe('Dashboard layout', () => {
  test('поддерживает разрешённые размеры виджетов', () => {
    const small = new DashboardWidgetSize('1x1')
    const wide = new DashboardWidgetSize('2x1')
    const large = new DashboardWidgetSize('2x2')

    expect([small.width, small.height]).toEqual([1, 1])
    expect([wide.width, wide.height]).toEqual([2, 1])
    expect([large.width, large.height]).toEqual([2, 2])
  })

  test('не принимает неизвестный размер', () => {
    expect(() => new DashboardWidgetSize('3x3')).toThrow(
      'Unsupported dashboard widget size',
    )
  })

  test('сохраняет и восстанавливает макет', () => {
    const original = new DashboardLayout({
      id: 'layout-1',
      unitId: 1,
      widgets: [
        {
          id: 'scheme-widget-1',
          type: 'scheme-list',
          position: {
            x: 0,
            y: 0,
          },
          size: '2x1',
          settings: {
            schemeIds: [12, 18],
          },
        },
      ],
    })

    const encoded = DashboardLayoutJSONEncoder.default(original)
    const storedJSON = JSON.stringify(encoded)
    const restored = DashboardLayoutJSONDecoder.parse(JSON.parse(storedJSON))

    expect(restored).toBeInstanceOf(DashboardLayout)
    expect(restored.widgets[0]).toBeInstanceOf(DashboardWidgetConfig)
    expect(restored.widgets[0].size).toBeInstanceOf(DashboardWidgetSize)

    expect(restored.unitId).toBe(1)
    expect(restored.widgets[0].size.value).toBe('2x1')
    expect(restored.widgets[0].settings.schemeIds).toEqual([12, 18])
  })
})
