const EQUIPMENT_TABS = [
  {
    id: 'overview',
    label: 'Обзор',
  },
  {
    id: 'options',
    label: 'Свойства',
  },
  {
    id: 'certificates',
    label: 'Сертификаты',
  },
  {
    id: 'events',
    label: 'События',
  },
  {
    id: 'permissions',
    label: 'Разрешения',
  },
]

const SENSOR_TABS = [
  {
    id: 'overview',
    label: 'Основное',
  },
  {
    id: 'options',
    label: 'Дополнительно',
  },
  {
    id: 'parameters',
    label: 'Параметры',
  },
  {
    id: 'events',
    label: 'События',
  },
]

export default class EquipmentDetailPresenter {
  constructor({ manager, type, data }) {
    if (!['equipment', 'sensor'].includes(type)) {
      throw new Error('Invalid equipment detail type.')
    }

    if (!data) {
      throw new Error('Equipment detail data is required.')
    }

    this.manager = manager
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
  }

  formatValue(value) {
    if (value === null || value === undefined || value === '') {
      return '—'
    }

    if (typeof value === 'boolean') {
      return value ? 'Да' : 'Нет'
    }

    return String(value)
  }

  formatDate(value) {
    if (!value) {
      return '—'
    }

    const date = new Date(value)

    if (Number.isNaN(date.getTime())) {
      return String(value)
    }

    return new Intl.DateTimeFormat('ru-RU', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    }).format(date)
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
          label: 'ID',
          value: this.formatValue(this.data.id),
        },
        {
          label: 'Серийный номер',
          value: this.formatValue(this.data.uid),
        },
        {
          label: 'Модель',
          value: this.formatValue(this.data.modelName),
        },
        {
          label: 'Дата производства',
          value: this.formatDate(this.data.dateMade),
        },
        {
          label: 'Дата продажи',
          value: this.formatDate(this.data.dateDistributed),
        },
      ]
    }

    if (tabId === 'options') {
      return [
        {
          label: 'Название',
          value: this.formatValue(this.data.name),
        },
        {
          label: 'Организация',
          value: this.formatValue(this.data.unitName),
        },
        {
          label: 'Тип модели',
          value: this.formatValue(this.data.kind),
        },
        {
          label: 'Переносное',
          value: this.formatValue(this.data.isPortable),
        },
        {
          label: 'Описание',
          value: this.formatValue(this.data.description),
        },
        {
          label: 'Расположение',
          value: this.formatValue(this.data.location),
        },
        {
          label: 'Документация',
          value: this.formatValue(this.data.docs),
        },
      ]
    }

    return []
  }

  getSensorRows(tabId) {
    if (tabId === 'overview') {
      return [
        {
          label: 'ID',
          value: this.formatValue(this.data.id),
        },
        {
          label: 'Номер',
          value: this.formatValue(this.data.number),
        },
        {
          label: 'MAC-адрес',
          value: this.formatValue(this.data.address),
        },
        {
          label: 'Производитель',
          value: this.formatValue(this.data.manufacturer),
        },
        {
          label: 'Версия ПО',
          value: this.formatValue(this.data.firmware),
        },
        {
          label: 'Дата производства',
          value: this.formatDate(this.data.dateMade),
        },
      ]
    }

    if (tabId === 'options') {
      return [
        {
          label: 'Название',
          value: this.formatValue(this.data.name),
        },
        {
          label: 'Оборудование',
          value: this.formatValue(this.data.equipmentId),
        },
        {
          label: 'UIN',
          value: this.formatValue(this.data.uin),
        },
        {
          label: 'Ошибки',
          value: this.formatValue(this.data.errors),
        },
      ]
    }

    return []
  }

  getPlaceholder(tabId) {
    const messages = {
      parameters: 'Параметры отсутствуют',
      certificates: 'Сертификаты отсутствуют',
      events: 'События отсутствуют',
      permissions: 'Управление разрешениями пока не поддерживается',
    }

    return messages[tabId] || 'Данные отсутствуют'
  }
}
