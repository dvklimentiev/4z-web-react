const WIDGET_DEFINITIONS = [
  {
    type: 'scheme-list',
    titleKey: 'dashboard.widgets.schemeList.title',
    descriptionKey: 'dashboard.widgets.schemeList.description',
    defaultSize: '1x1',

    defaultSettings: {
      schemeIds: [],
    },
  },

  {
    type: 'documentation',
    titleKey: 'dashboard.widgets.documentation.title',
    descriptionKey: 'dashboard.widgets.documentation.description',
    defaultSize: '1x1',

    defaultSettings: {
      presetIds: [],
      customLinks: [],
    },
  },

  {
    type: 'malfunction-list',
    titleKey: 'dashboard.widgets.malfunctions.title',
    descriptionKey: 'dashboard.widgets.malfunctions.description',
    defaultSize: '1x1',

    defaultSettings: {},
  },

  {
    type: 'calendar',
    titleKey: 'dashboard.widgets.calendar.title',
    descriptionKey: 'dashboard.widgets.calendar.description',
    defaultSize: '2x2',

    defaultSettings: {
      notesByDate: {},
    },
  },

  {
    type: 'maintenance-calendar',
    titleKey: 'dashboard.widgets.maintenanceCalendar.title',
    descriptionKey: 'dashboard.widgets.maintenanceCalendar.description',
    defaultSize: '2x2',
    defaultSettings: {},
  },
]

function copyDefinition(definition) {
  return {
    ...definition,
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
