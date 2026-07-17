const WIDGET_DEFINITIONS = [
  {
    type: 'scheme-list',
    title: 'Схемы',
    description: 'Быстрый доступ к выбранным схемам',
    defaultSize: '1x1',
    availableSizes: ['1x1', '2x1', '2x2'],
    defaultSettings: {
      schemeIds: [],
    },
  },
  {
    type: 'documentation',
    title: 'Документация',
    description: 'Быстрый доступ к документам и ссылкам',
    defaultSize: '1x1',
    availableSizes: ['1x1', '2x1', '2x2'],
    defaultSettings: {
      presetIds: [],
      customLinks: [],
    },
  },
]

function copyDefinition(definition) {
  return {
    ...definition,
    availableSizes: [...definition.availableSizes],
    defaultSettings: structuredClone(definition.defaultSettings),
  }
}

export default class DashboardWidgetCatalog {
  static getAll() {
    return WIDGET_DEFINITIONS.map(copyDefinition)
  }

  static get(type) {
    const definition = WIDGET_DEFINITIONS.find((item) => item.type === type)

    return definition ? copyDefinition(definition) : null
  }

  static createWidgetData(type) {
    const definition = this.get(type)

    if (!definition) {
      throw new Error(`Unknown dashboard widget type: ${type}`)
    }

    return {
      type: definition.type,
      size: definition.defaultSize,
      settings: definition.defaultSettings,
    }
  }
}
