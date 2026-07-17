import { describe, expect, test } from 'vitest'
import EquipmentTreeItem from './model/data/EquipmentTreeItem'
import EquipmentsFilter from './model/filter/EquipmentsFilter'
import EquipmentsManager from './model/manager'
import EquipmentsExplorerManager from './components/explorer/model/EquipmentsExplorerManager'
import EquipmentsExplorerPresenter from './components/explorer/presenter/EquipmentsExplorerPresenter'
import EquipmentTreeModel from './components/list/model/EquipmentTreeModel'
import Equipment from './model/data/Equipment'
import Sensor from './model/data/Sensor'
import EquipmentDetailManager from './components/detail/model/EquipmentDetailManager'
import EquipmentDetailPresenter from './components/detail/presenter/EquipmentDetailPresenter'
import EquipmentPermission from './model/data/EquipmentPermission'
import EquipmentAccessPolicy from './model/policy/EquipmentAccessPolicy'

describe('EquipmentsManager', () => {
  test('загружает и декодирует дерево оборудования', async () => {
    let receivedRequest = null

    const remoteAPI = {
      tree: async (request) => {
        receivedRequest = request

        return [
          {
            id: 1,
            parent: null,
            name: 'Цех',
            description: 'Корневой элемент',
          },
          {
            id: 2,
            parent: 1,
            name: 'Насос',
            description: 'Оборудование',
          },
          {
            id: 3,
            parent: 2,
            name: 'Датчик температуры',
            description: 'Датчик',
          },
        ]
      },
    }

    const manager = new EquipmentsManager(remoteAPI)

    const filter = new EquipmentsFilter({
      unit: 22,
      search: 'насос',
    })

    const items = await manager.tree(filter)

    expect(receivedRequest).toEqual({
      id: null,
      dateStart: null,
      dateFinish: null,
      unit: 22,
      owned: null,
      search: 'насос',
      page: 0,
    })

    expect(items).toHaveLength(3)

    items.forEach((item) => {
      expect(item).toBeInstanceOf(EquipmentTreeItem)
    })

    expect(items[0].type).toBe('equipment')
    expect(items[1].type).toBe('equipment')
    expect(items[2].type).toBe('sensor')
  })

  test('преобразует объект ответа сервера в массив', async () => {
    const remoteAPI = {
      tree: async () => ({
        first: {
          id: 1,
          parent: null,
          name: 'Первое оборудование',
        },
        second: {
          id: 2,
          parent: null,
          name: 'Второе оборудование',
        },
      }),
    }

    const manager = new EquipmentsManager(remoteAPI)
    const filter = new EquipmentsFilter({ unit: 22 })

    const items = await manager.tree(filter)

    expect(items).toHaveLength(2)
    expect(items[0]).toBeInstanceOf(EquipmentTreeItem)
    expect(items[1]).toBeInstanceOf(EquipmentTreeItem)
  })

  test('не принимает обычный объект вместо EquipmentsFilter', async () => {
    const remoteAPI = {
      tree: async () => [],
    }

    const manager = new EquipmentsManager(remoteAPI)

    await expect(manager.tree({ unit: 22 })).rejects.toThrow(
      'Illegal attribute type filter.',
    )
  })

  test('получает и декодирует оборудование', async () => {
    let receivedId = null

    const remoteAPI = {
      tree: async () => [],
      getEquipment: async (id) => {
        receivedId = id

        return {
          id: 22,
          uid: 'equipment-uid',
          unit: 1,
          units_name: 'Основной объект',
          model_id: 5,
          model_name: 'Насос',
          name: 'Насосная станция',
          is_portable: 1,
          errors: 2,
        }
      },
    }

    const manager = new EquipmentsManager(remoteAPI)

    const equipment = await manager.getEquipment('22.15')

    expect(receivedId).toBe(22)
    expect(equipment).toBeInstanceOf(Equipment)
    expect(equipment.id).toBe(22)
    expect(equipment.modelName).toBe('Насос')
    expect(equipment.unitName).toBe('Основной объект')
    expect(equipment.isPortable).toBe(true)
    expect(equipment.isError).toBe(true)
  })

  test('получает и декодирует датчик', async () => {
    let receivedId = null

    const remoteAPI = {
      tree: async () => [],
      getSensor: async (id) => {
        receivedId = id

        return {
          id: 15,
          device: 22,
          name: 'Датчик температуры',
          address: 'AA:BB:CC:DD',
          manufacturer: '4Z',
          firmware: '1.2.3',
          num: 7,
          errors: 0,
        }
      },
    }

    const manager = new EquipmentsManager(remoteAPI)

    const sensor = await manager.getSensor('22.15')

    expect(receivedId).toBe(15)
    expect(sensor).toBeInstanceOf(Sensor)
    expect(sensor.id).toBe(15)
    expect(sensor.equipmentId).toBe(22)
    expect(sensor.name).toBe('Датчик температуры')
    expect(sensor.manufacturer).toBe('4Z')
    expect(sensor.number).toBe(7)
    expect(sensor.isError).toBe(false)
  })

  test('оставляет только доступное пользователю оборудование', async () => {
    const remoteAPI = {
      tree: async () => [
        {
          id: 1,
          parent: null,
          name: 'Доступный насос',
        },
        {
          id: '1.11',
          parent: 1,
          name: 'Доступный датчик',
        },
        {
          id: 2,
          parent: null,
          name: 'Чужой насос',
        },
        {
          id: '2.12',
          parent: 2,
          name: 'Чужой датчик',
        },
      ],

      find: async () => [
        {
          id: 1,
          name: 'Доступный насос',
        },
        {
          id: 2,
          name: 'Чужой насос',
        },
      ],

      getPermissions: async ({ id }) => {
        if (id === 1) {
          return [
            {
              id: 100,
              user: 22,
              equipment: 1,
            },
          ]
        }

        return [
          {
            id: 101,
            user: 99,
            equipment: 2,
          },
        ]
      },
    }

    const manager = new EquipmentsManager(remoteAPI)
    const filter = new EquipmentsFilter({ unit: 1 })

    const items = await manager.accessibleTree(filter, 22)

    expect(items.map((item) => item.id)).toEqual([1, '1.11'])
  })
})

describe('EquipmentsExplorerPresenter', () => {
  test('инициализирует дерево и восстанавливает раскрытые элементы', async () => {
    let receivedFilter = null
    let receivedUserId = null

    const equipmentsManager = {
      accessibleTree: async (filter, userId) => {
        receivedFilter = filter
        receivedUserId = userId

        return [
          {
            id: 1,
            name: 'Оборудование',
            type: 'equipment',
          },
        ]
      },
    }

    const storage = {
      getItem: () => JSON.stringify(['1', '2']),
      setItem: () => {},
    }

    const manager = new EquipmentsExplorerManager()

    const presenter = new EquipmentsExplorerPresenter({
      manager,
      equipmentsManager,
      unitId: 22,
      userId: 22,
      storage,
    })

    await presenter.initialize()

    const state = manager.getState()

    expect(receivedFilter).toBeInstanceOf(EquipmentsFilter)
    expect(receivedFilter.unit).toBe(22)
    expect(receivedUserId).toBe(22)

    expect(state.items).toHaveLength(1)
    expect(state.openIds).toEqual(['1', '2'])
    expect(state.isTreeLoading).toBe(false)
    expect(state.treeError).toBe('')
  })

  test('сохраняет раскрытые элементы', () => {
    let savedValue = null

    const storage = {
      getItem: () => null,
      setItem: (key, value) => {
        savedValue = {
          key,
          value,
        }
      },
    }

    const manager = new EquipmentsExplorerManager()

    const presenter = new EquipmentsExplorerPresenter({
      manager,
      equipmentsManager: {
        accessibleTree: async () => [],
      },
      unitId: 22,
      userId: 22,
      storage,
    })

    presenter.toggleOpenId(15)

    expect(manager.getState().openIds).toEqual(['15'])

    expect(savedValue).toEqual({
      key: 'equipments.openIds',
      value: JSON.stringify(['15']),
    })
  })

  test('сохраняет ошибку загрузки в состоянии', async () => {
    const manager = new EquipmentsExplorerManager()

    const presenter = new EquipmentsExplorerPresenter({
      manager,
      equipmentsManager: {
        accessibleTree: async () => {
          throw new Error('Ошибка сервера')
        },
      },
      unitId: 22,
      userId: 22,
    })

    await presenter.loadTree()

    const state = manager.getState()

    expect(state.items).toEqual([])
    expect(state.isTreeLoading).toBe(false)
    expect(state.treeError).toBe('Ошибка сервера')
  })

  test('загружает выбранное оборудование и датчик', async () => {
    const equipment = new Equipment()
    equipment.id = 22
    equipment.name = 'Насос'

    const sensor = new Sensor()
    sensor.id = 15
    sensor.name = 'Датчик температуры'

    const equipmentsManager = {
      accessibleTree: async () => [],
      getEquipment: async () => equipment,
      getSensor: async () => sensor,
    }

    const manager = new EquipmentsExplorerManager()

    const presenter = new EquipmentsExplorerPresenter({
      manager,
      equipmentsManager,
      unitId: 1,
      userId: 22,
    })

    await presenter.selectItem({
      id: '22.15',
      type: 'equipment',
    })

    expect(manager.getState().selected).toEqual({
      id: '22.15',
      type: 'equipment',
    })
    expect(manager.getState().detail).toBe(equipment)
    expect(manager.getState().isDetailLoading).toBe(false)

    await presenter.selectItem({
      id: '22.15',
      type: 'sensor',
    })

    expect(manager.getState().selected).toEqual({
      id: '22.15',
      type: 'sensor',
    })
    expect(manager.getState().detail).toBe(sensor)
    expect(manager.getState().isDetailLoading).toBe(false)
  })

  test('сохраняет ошибку загрузки выбранного элемента', async () => {
    const manager = new EquipmentsExplorerManager()

    const presenter = new EquipmentsExplorerPresenter({
      manager,
      equipmentsManager: {
        accessibleTree: async () => [],
        getEquipment: async () => {
          throw new Error('Оборудование не найдено')
        },
      },
      unitId: 1,
      userId: 22,
    })

    await presenter.selectItem({
      id: 22,
      type: 'equipment',
    })

    const state = manager.getState()

    expect(state.detail).toBe(null)
    expect(state.detailError).toBe('Оборудование не найдено')
    expect(state.isDetailLoading).toBe(false)
  })
})

describe('EquipmentTreeModel', () => {
  test('строит иерархию оборудования и датчиков', () => {
    const model = new EquipmentTreeModel([
      {
        id: 1,
        parent: null,
        name: 'Цех',
      },
      {
        id: 2,
        parent: 1,
        name: 'Насос',
      },
      {
        id: 3,
        parent: 2,
        name: 'Датчик температуры',
      },
    ])

    const tree = model.build()

    expect(tree).toHaveLength(1)
    expect(tree[0].item.id).toBe(1)

    expect(tree[0].children).toHaveLength(1)
    expect(tree[0].children[0].item.id).toBe(2)

    expect(tree[0].children[0].children).toHaveLength(1)
    expect(tree[0].children[0].children[0].item.id).toBe(3)
  })

  test('сохраняет родителей найденного элемента', () => {
    const model = new EquipmentTreeModel([
      {
        id: 1,
        parent: null,
        name: 'Цех',
      },
      {
        id: 2,
        parent: 1,
        name: 'Насос',
      },
      {
        id: 3,
        parent: 2,
        name: 'Датчик температуры',
      },
    ])

    const tree = model.build('температуры')

    expect(tree).toHaveLength(1)
    expect(tree[0].item.id).toBe(1)
    expect(tree[0].children[0].item.id).toBe(2)
    expect(tree[0].children[0].children[0].item.id).toBe(3)
  })

  test('возвращает пустое дерево, если ничего не найдено', () => {
    const model = new EquipmentTreeModel([
      {
        id: 1,
        parent: null,
        name: 'Насос',
      },
    ])

    const tree = model.build('несуществующее оборудование')

    expect(tree).toEqual([])
  })
})

describe('EquipmentDetailPresenter', () => {
  test('возвращает вкладки оборудования', () => {
    const equipment = new Equipment()
    const manager = new EquipmentDetailManager()

    const presenter = new EquipmentDetailPresenter({
      manager,
      type: 'equipment',
      data: equipment,
    })

    expect(presenter.getTabs().map((tab) => tab.id)).toEqual([
      'overview',
      'options',
      'certificates',
      'events',
      'permissions',
    ])
  })

  test('переключает доступную вкладку', () => {
    const sensor = new Sensor()
    const manager = new EquipmentDetailManager()

    const presenter = new EquipmentDetailPresenter({
      manager,
      type: 'sensor',
      data: sensor,
    })

    presenter.changeTab('parameters')

    expect(manager.getState().activeTab).toBe('parameters')

    expect(() => {
      presenter.changeTab('certificates')
    }).toThrow('Unknown detail tab: certificates')
  })

  test('готовит строки карточки оборудования', () => {
    const equipment = new Equipment()

    equipment.id = 22
    equipment.name = 'Насосная станция'
    equipment.modelName = 'Насос'
    equipment.isPortable = true

    const presenter = new EquipmentDetailPresenter({
      manager: new EquipmentDetailManager(),
      type: 'equipment',
      data: equipment,
    })

    expect(presenter.getRows('options')).toEqual(
      expect.arrayContaining([
        {
          label: 'Название',
          value: 'Насосная станция',
        },
        {
          label: 'Переносное',
          value: 'Да',
        },
      ]),
    )
  })
})

describe('EquipmentAccessPolicy', () => {
  test('разрешает просмотр оборудования пользователю', () => {
    const permission = new EquipmentPermission()
    permission.userId = 22

    const policy = new EquipmentAccessPolicy(22)

    expect(policy.canView([permission])).toBe(true)
  })

  test('запрещает просмотр чужого оборудования', () => {
    const permission = new EquipmentPermission()
    permission.userId = 15

    const policy = new EquipmentAccessPolicy(22)

    expect(policy.canView([permission])).toBe(false)
    expect(policy.canView([])).toBe(false)
  })
})
