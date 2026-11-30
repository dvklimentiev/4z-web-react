const EQUIPMENT_TABS = [
  {
    id: 'overview',
    labelKey: 'equipment.detail.tabs.equipment.overview',
  },
  {
    id: 'options',
    labelKey: 'equipment.detail.tabs.equipment.options',
  },
  {
    id: 'certificates',
    labelKey: 'equipment.detail.tabs.equipment.certificates',
  },
  {
    id: 'events',
    labelKey: 'equipment.detail.tabs.equipment.events',
  },
  {
    id: 'cameras',
    labelKey: 'equipment.detail.tabs.equipment.cameras',
  },
]

const SENSOR_TABS = [
  {
    id: 'overview',
    labelKey: 'equipment.detail.tabs.sensor.overview',
  },
  // {
  //   id: 'options',
  //   labelKey: 'equipment.detail.tabs.sensor.options',
  // },
  {
    id: 'parameters',
    labelKey: 'equipment.detail.tabs.sensor.parameters',
  },
  // {
  //   id: 'events',
  //   labelKey: 'equipment.detail.tabs.sensor.events',
  // },
  {
    id: 'maintenance',
    labelKey: 'equipment.detail.tabs.sensor.maintenance',
  },
  {
    id: 'malfunctions',
    labelKey: 'equipment.detail.tabs.sensor.malfunctions',
  },
]

export default class EquipmentDetailPresenter {
  constructor({ manager, equipmentsManager, type, data }) {
    if (!['equipment', 'sensor'].includes(type)) {
      throw new Error('Invalid equipment detail type.')
    }

    if (!data) {
      throw new Error('Equipment detail data is required.')
    }

    this.manager = manager
    this.equipmentsManager = equipmentsManager
    this.type = type
    this.data = data
  }

  getTabs() {
    return this.type === 'equipment' ? EQUIPMENT_TABS : SENSOR_TABS
  }

  changeTab(tabId) {
    const tabExists = this.getTabs().some((tab) => tab.id === tabId)

    if (!tabExists) {
      throw new Error(`Unknown detail tab: ${tabId}`)
    }

    this.manager.setActiveTab(tabId)

    if (this.type !== 'sensor' || tabId !== 'parameters') {
      return
    }

    const state = this.manager.getState()

    if (state.areParametersLoaded || state.isParametersLoading) {
      return
    }

    void this.loadParameters()
  }

  async loadParameters() {
    if (
      !this.equipmentsManager ||
      typeof this.equipmentsManager.getSensorParameters !== 'function'
    ) {
      this.manager.setParametersError(
        new Error('Sensor parameters loader is not available.'),
      )
      return
    }

    this.manager.beginParametersLoading()

    try {
      const parameters = await this.equipmentsManager.getSensorParameters(
        this.data.id,
      )

      this.manager.setParameters(parameters)
    } catch (error) {
      this.manager.setParametersError(error)
    }
  }

  getRows(tabId) {
    if (this.type === 'equipment') {
      return this.getEquipmentRows(tabId)
    }

    return this.getSensorRows(tabId)
  }

  getEquipmentRows(tabId) {
    if (tabId === 'overview') {
      return [
        {
          labelKey: 'equipment.detail.fields.id',
          value: this.data.uid,
        },
        {
          labelKey: 'equipment.detail.fields.serialNumber',
          value: this.data.uid,
        },
        {
          labelKey: 'equipment.detail.fields.model',
          value: this.data.modelName,
        },
        {
          labelKey: 'equipment.detail.fields.manufactureDate',
          value: this.data.dateMade,
          format: 'date',
        },
        {
          labelKey: 'equipment.detail.fields.saleDate',
          value: this.data.dateDistributed,
          format: 'date',
        },
      ]
    }

    if (tabId === 'options') {
      return [
        {
          labelKey: 'equipment.detail.fields.organization',
          value: this.data.unitName,
        },
        {
          labelKey: 'equipment.detail.fields.modelType',
          value: this.data.kind,
        },
        {
          labelKey: 'equipment.detail.fields.portable',
          value: this.data.isPortable,
        },
        {
          labelKey: 'equipment.detail.fields.description',
          value: this.data.description,
        },
        {
          labelKey: 'equipment.detail.fields.location',
          value: this.data.location,
        },
        {
          labelKey: 'equipment.detail.fields.documentation',
          value: this.data.docs,
        },
      ]
    }

    return []
  }

  getSensorRows(tabId) {
    if (tabId === 'overview') {
      return [
        {
          labelKey: 'equipment.detail.fields.id',
          value: this.data.id,
        },
        // {
        //   labelKey: 'equipment.detail.fields.name',
        //   value: this.data.name,
        // },
        // {
        //   labelKey: 'equipment.detail.fields.number',
        //   value: this.data.number,
        // },
        // {
        //   labelKey: 'equipment.detail.fields.macAddress',
        //   value: this.data.address,
        // },
        {
          labelKey: 'equipment.detail.fields.manufacturer',
          value: this.data.manufacturer,
        },
        {
          labelKey: 'equipment.detail.fields.firmwareVersion',
          value: this.data.firmware,
        },
        {
          labelKey: 'equipment.detail.fields.manufactureDate',
          value: this.data.dateMade,
          format: 'date',
        },
      ]
    }

    if (tabId === 'options') {
      return [
        {
          labelKey: 'equipment.detail.fields.name',
          value: this.data.name,
        },
        // {
        //   labelKey: 'equipment.detail.fields.equipment',
        //   value: this.data.equipmentId,
        // },
        // {
        //   labelKey: 'equipment.detail.fields.uin',
        //   value: this.data.uin,
        // },
        // {
        //   labelKey: 'equipment.detail.fields.errors',
        //   value: this.data.errors,
        // },
      ]
    }

    return []
  }

  getPlaceholder(tabId) {
    const keys = {
      parameters: 'equipment.detail.placeholders.parameters',
      certificates: 'equipment.detail.placeholders.certificates',
      events: 'equipment.detail.placeholders.events',
      malfunctions: 'equipment.detail.placeholders.malfunctions',
    }

    return keys[tabId] || 'equipment.detail.placeholders.default'
  }
}
