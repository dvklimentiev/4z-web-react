import { describe, expect, test } from 'vitest'
import Scheme from './model/data/Scheme'
import SchemeSummary from './model/data/SchemeSummary'
import SchemesFilter from './model/filter/SchemesFilter'
import SchemesManager from './model/manager'
import SchemesExplorerManager from './components/explorer/model/SchemesExplorerManager'
import SchemesExplorerPresenter from './components/explorer/presenter/SchemesExplorerPresenter'
import SchemeTreeModel from './components/list/model/SchemeTreeModel'
import SchemesExplorerStorage from './components/explorer/model/SchemesExplorerStorage'
import SchemeViewerModel from './components/detail/model/SchemeViewerModel'
import SchemeDataSourceModel from './components/editor/model/SchemeDataSourceModel'
import SchemeDetailManager from './components/detail/model/SchemeDetailManager'
import SchemeDetailPresenter from './components/detail/presenter/SchemeDetailPresenter'
import SchemeDetailStorage from './components/detail/model/SchemeDetailStorage'
import SchemeProfileFormManager from './components/profile-form/model/SchemeProfileFormManager'
import SchemeProfileFormPresenter from './components/profile-form/presenter/SchemeProfileFormPresenter'

function createRemoteAPI(overrides = {}) {
  return {
    find: async () => [],
    get: async () => null,
    create: async () => null,
    update: async () => null,
    remove: async () => null,
    getCurrentValues: async () => [],
    subscribeCurrentValues: () => () => {},
    sendCommand: async () => null,
    ...overrides,
  }
}

function createScheme(overrides = {}) {
  const scheme = new Scheme()

  scheme.id = Object.hasOwn(overrides, 'id') ? overrides.id : 12
  scheme.parent = overrides.parent ?? null
  scheme.unit = overrides.unit ?? 1
  scheme.author = overrides.author ?? 22
  scheme.name = overrides.name ?? 'Схема'
  scheme.description = overrides.description ?? 'Описание'
  scheme.data = overrides.data ?? { nodes: [] }
  scheme.proxy = overrides.proxy ?? {}

  return scheme
}

describe('SchemesManager', () => {
  test('загружает и декодирует список схем', async () => {
    let receivedRequest = null

    const remoteAPI = createRemoteAPI({
      find: async (request) => {
        receivedRequest = request

        return [
          {
            id: '10',
            parent: null,
            name: 'Главная схема',
            description: 'Описание',
          },
          {
            id: '11',
            parent: '10',
            name: 'Дочерняя схема',
          },
        ]
      },
    })

    const manager = new SchemesManager(remoteAPI)
    const filter = new SchemesFilter({
      unit: 1,
      search: null,
      page: 0,
    })

    const schemes = await manager.find(filter)

    expect(receivedRequest).toEqual({
      unit: 1,
      dateStart: null,
      dateFinish: null,
      search: null,
      page: 0,
    })

    expect(schemes).toHaveLength(2)
    expect(schemes[0]).toBeInstanceOf(SchemeSummary)
    expect(schemes[0].parent).toBeNull()
    expect(schemes[1].parent).toBe(10)
  })

  test('получает и декодирует полную схему', async () => {
    const remoteAPI = createRemoteAPI({
      get: async (id) => ({
        id,
        parent: null,
        unit: '1',
        name: 'Схема подстанции',
        description: 'Основная схема',
        author_id: '22',
        author_name: 'Иван',
        create: '2026-07-13T10:00:00Z',
        data: '{"nodes":[{"id":1}]}',
        proxy: '{"node-1":{"incoming":[]}}',
      }),
    })

    const manager = new SchemesManager(remoteAPI)
    const scheme = await manager.get(12)

    expect(scheme).toBeInstanceOf(Scheme)
    expect(scheme.id).toBe(12)
    expect(scheme.unit).toBe(1)
    expect(scheme.author).toBe(22)
    expect(scheme.authorName).toBe('Иван')

    expect(scheme.data).toEqual({
      nodes: [{ id: 1 }],
    })

    expect(scheme.proxy).toEqual({
      'node-1': {
        incoming: [],
      },
    })

    expect(scheme.create).toBe('2026-07-13T10:00:00Z')
    expect(scheme.author_name).toBe('Иван')
  })

  test('проверяет тип фильтра и идентификатор', async () => {
    const manager = new SchemesManager(createRemoteAPI())

    await expect(manager.find({ unit: 1 })).rejects.toThrow(
      'Filter must be a SchemesFilter.',
    )

    await expect(manager.get(0)).rejects.toThrow('Invalid scheme id.')
  })

  test('создаёт схему', async () => {
    let receivedAttr = null

    const remoteAPI = createRemoteAPI({
      create: async (attr) => {
        receivedAttr = attr

        return {
          insertId: 15,
        }
      },
    })

    const manager = new SchemesManager(remoteAPI)

    const scheme = createScheme({
      id: null,
      name: '  Новая схема  ',
      description: '  Описание схемы  ',
    })

    const result = await manager.create(scheme)

    expect(result).toEqual({
      insertId: 15,
    })

    expect(receivedAttr).toEqual({
      parent: null,
      unit: 1,
      name: 'Новая схема',
      description: 'Описание схемы',
      author: 22,
      data: '{"nodes":[]}',
      proxy: '{}',
    })
  })

  test('изменяет профиль схемы', async () => {
    let receivedId = null
    let receivedAttr = null

    const remoteAPI = createRemoteAPI({
      update: async (id, attr) => {
        receivedId = id
        receivedAttr = attr

        return {
          updated: true,
        }
      },
    })

    const manager = new SchemesManager(remoteAPI)

    const scheme = createScheme({
      id: 12,
      name: '  Новое название  ',
      description: '  Новое описание  ',
    })

    const result = await manager.updateProfile(scheme)

    expect(result).toEqual({
      updated: true,
    })

    expect(receivedId).toBe(12)

    expect(receivedAttr).toEqual({
      name: 'Новое название',
      description: 'Новое описание',
    })
  })

  test('сохраняет модель и proxy схемы', async () => {
    let receivedId = null
    let receivedAttr = null

    const remoteAPI = createRemoteAPI({
      update: async (id, attr) => {
        receivedId = id
        receivedAttr = attr

        return {
          updated: true,
        }
      },
    })

    const manager = new SchemesManager(remoteAPI)

    const scheme = createScheme({
      id: 12,
      data: {
        nodes: [
          {
            id: 1,
            type: 'indicator',
          },
        ],
      },
      proxy: {
        'node-1': {
          incoming: [],
          outgoing: [],
        },
      },
    })

    const result = await manager.updateModel(scheme)

    expect(result).toEqual({
      updated: true,
    })

    expect(receivedId).toBe(12)

    expect(receivedAttr).toEqual({
      data: '{"nodes":[{"id":1,"type":"indicator"}]}',
      proxy: '{"node-1":{"incoming":[],"outgoing":[]}}',
    })
  })

  test('удаляет схему по идентификатору', async () => {
    let receivedId = null

    const remoteAPI = createRemoteAPI({
      remove: async (id) => {
        receivedId = id

        return {
          removed: true,
        }
      },
    })

    const manager = new SchemesManager(remoteAPI)
    const result = await manager.remove('12')

    expect(result).toEqual({
      removed: true,
    })

    expect(receivedId).toBe(12)
  })
})

describe('SchemesExplorerManager', () => {
  test('управляет состоянием списка', () => {
    const manager = new SchemesExplorerManager()

    expect(manager.getState().isListLoading).toBe(true)
    expect(manager.getState().items).toEqual([])

    manager.finishListLoading([
      {
        id: 1,
        name: 'Схема',
      },
    ])

    expect(manager.getState().isListLoading).toBe(false)
    expect(manager.getState().listError).toBe('')
    expect(manager.getState().items).toEqual([
      {
        id: 1,
        name: 'Схема',
      },
    ])

    manager.setSearch('подстанция')

    expect(manager.getState().search).toBe('подстанция')

    manager.failListLoading('Ошибка загрузки')

    expect(manager.getState().items).toEqual([])
    expect(manager.getState().listError).toBe('Ошибка загрузки')
  })

  test('управляет загрузкой выбранной схемы', () => {
    const manager = new SchemesExplorerManager()
    const scheme = createScheme({
      id: 12,
    })

    manager.startDetailLoading(12)

    expect(manager.getState().selectedId).toBe(12)
    expect(manager.getState().selectedScheme).toBeNull()
    expect(manager.getState().isDetailLoading).toBe(true)

    manager.finishDetailLoading(scheme)

    expect(manager.getState().selectedScheme).toBe(scheme)
    expect(manager.getState().isDetailLoading).toBe(false)
    expect(manager.getState().detailError).toBe('')

    manager.clearDetail()

    expect(manager.getState().selectedId).toBeNull()
    expect(manager.getState().selectedScheme).toBeNull()
  })

  test('управляет формами и уведомляет подписчиков', () => {
    const manager = new SchemesExplorerManager()
    const parent = createScheme({
      id: 10,
    })

    let notifications = 0

    const unsubscribe = manager.subscribe(() => {
      notifications += 1
    })

    manager.openCreate(parent)

    expect(manager.getState().isCreateOpen).toBe(true)
    expect(manager.getState().createParentScheme).toBe(parent)
    expect(notifications).toBe(1)

    manager.closeCreate()

    expect(manager.getState().isCreateOpen).toBe(false)
    expect(manager.getState().createParentScheme).toBeNull()
    expect(notifications).toBe(2)

    unsubscribe()
    manager.openProfile()

    expect(manager.getState().isProfileOpen).toBe(true)
    expect(notifications).toBe(2)
  })

  test('управляет раскрытыми ветками дерева', () => {
    const manager = new SchemesExplorerManager()

    manager.setOpenIds([1, 2])

    expect(manager.getState().openIds).toEqual(['1', '2'])

    manager.toggleOpenId(2)

    expect(manager.getState().openIds).toEqual(['1'])

    manager.toggleOpenId(3)

    expect(manager.getState().openIds).toEqual(['1', '3'])
  })
})

describe('SchemesExplorerPresenter', () => {
  test('загружает список и схему из URL', async () => {
    let receivedFilter = null
    let receivedId = null

    const selectedScheme = createScheme({
      id: 12,
      name: 'Открытая схема',
    })

    const schemesManager = {
      find: async (filter) => {
        receivedFilter = filter

        return [
          {
            id: 12,
            parent: null,
            name: 'Открытая схема',
          },
        ]
      },

      get: async (id) => {
        receivedId = id
        return selectedScheme
      },
    }

    const manager = new SchemesExplorerManager()

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      unitId: 1,
    })

    await presenter.initialize(12)

    expect(receivedFilter).toBeInstanceOf(SchemesFilter)
    expect(receivedFilter.unit).toBe(1)
    expect(receivedId).toBe(12)

    expect(manager.getState().items).toHaveLength(1)
    expect(manager.getState().selectedId).toBe(12)
    expect(manager.getState().selectedScheme).toBe(selectedScheme)
    expect(manager.getState().isDetailLoading).toBe(false)
  })

  test('сохраняет ошибку загрузки списка', async () => {
    const schemesManager = {
      find: async () => {
        throw new Error('Сервер схем недоступен')
      },
      get: async () => null,
    }

    const manager = new SchemesExplorerManager()

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      unitId: 1,
    })

    await presenter.initialize()

    expect(manager.getState().items).toEqual([])
    expect(manager.getState().isListLoading).toBe(false)
    expect(manager.getState().listError).toBe('Сервер схем недоступен')

    presenter.changeSearch('подстанция')

    expect(manager.getState().search).toBe('подстанция')
  })

  test('игнорирует устаревший ответ выбранной схемы', async () => {
    let resolveFirst
    let resolveSecond

    const firstScheme = createScheme({
      id: 1,
      name: 'Первая схема',
    })

    const secondScheme = createScheme({
      id: 2,
      name: 'Вторая схема',
    })

    const schemesManager = {
      find: async () => [],
      get: (id) =>
        new Promise((resolve) => {
          if (id === 1) {
            resolveFirst = resolve
          } else {
            resolveSecond = resolve
          }
        }),
    }

    const manager = new SchemesExplorerManager()

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      unitId: 1,
    })

    const firstRequest = presenter.selectScheme(1)
    const secondRequest = presenter.selectScheme(2)

    resolveSecond(secondScheme)
    await secondRequest

    resolveFirst(firstScheme)
    await firstRequest

    expect(manager.getState().selectedId).toBe(2)
    expect(manager.getState().selectedScheme).toBe(secondScheme)
  })

  test('создаёт схему и выбирает её', async () => {
    let createdScheme = null

    const loadedScheme = createScheme({
      id: 15,
      name: 'Новая схема',
    })

    const schemesManager = {
      find: async () => [],
      get: async () => loadedScheme,

      create: async (scheme) => {
        createdScheme = scheme

        return {
          insertId: 15,
        }
      },
    }

    const manager = new SchemesExplorerManager()
    const parent = createScheme({
      id: 10,
    })

    manager.openCreate(parent)

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      unitId: 1,
      userId: 22,
    })

    const result = await presenter.createScheme({
      name: 'Новая схема',
      description: 'Описание',
    })

    expect(result).toEqual({
      insertId: 15,
    })

    expect(createdScheme).toBeInstanceOf(Scheme)
    expect(createdScheme.parent).toBe(10)
    expect(createdScheme.unit).toBe(1)
    expect(createdScheme.author).toBe(22)
    expect(createdScheme.name).toBe('Новая схема')

    expect(manager.getState().isCreateOpen).toBe(false)
    expect(manager.getState().selectedId).toBe(15)
    expect(manager.getState().selectedScheme).toBe(loadedScheme)
  })

  test('изменяет профиль, не меняя старый объект заранее', async () => {
    let receivedScheme = null

    const currentScheme = createScheme({
      id: 12,
      name: 'Старое название',
      description: 'Старое описание',
    })

    const updatedScheme = createScheme({
      id: 12,
      name: 'Новое название',
      description: 'Новое описание',
    })

    const schemesManager = {
      find: async () => [],
      get: async () => updatedScheme,

      updateProfile: async (scheme) => {
        receivedScheme = scheme

        return {
          updated: true,
        }
      },
    }

    const manager = new SchemesExplorerManager()

    manager.startDetailLoading(12)
    manager.finishDetailLoading(currentScheme)
    manager.openProfile()

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      unitId: 1,
      userId: 22,
    })

    const result = await presenter.updateProfile({
      name: 'Новое название',
      description: 'Новое описание',
    })

    expect(receivedScheme).toBeInstanceOf(Scheme)
    expect(receivedScheme).not.toBe(currentScheme)
    expect(receivedScheme.name).toBe('Новое название')

    // Старый объект состояния не мутировал до ответа backend.
    expect(currentScheme.name).toBe('Старое название')

    expect(result).toBe(updatedScheme)
    expect(manager.getState().selectedScheme).toBe(updatedScheme)
    expect(manager.getState().isProfileOpen).toBe(false)
    expect(manager.getState().isDetailLoading).toBe(false)
  })

  test('сохраняет модель редактора и обновляет карточку', async () => {
    let receivedScheme = null

    const currentScheme = createScheme({
      id: 12,
      data: {
        nodes: [],
      },
      proxy: {
        source: 10,
      },
    })

    const updatedScheme = createScheme({
      id: 12,
      data: {
        nodes: [{ id: 1 }],
      },
      proxy: {
        source: 10,
      },
    })

    const schemesManager = {
      find: async () => [],
      get: async () => updatedScheme,

      updateModel: async (scheme) => {
        receivedScheme = scheme
        return { updated: true }
      },
    }

    const manager = new SchemesExplorerManager()

    manager.startDetailLoading(12)
    manager.finishDetailLoading(currentScheme)
    manager.setEditorScheme(currentScheme)

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      unitId: 1,
      userId: 22,
    })

    const result = await presenter.saveModel({
      nodes: [{ id: 1 }],
    })

    expect(receivedScheme).toBeInstanceOf(Scheme)
    expect(receivedScheme).not.toBe(currentScheme)

    expect(receivedScheme.data).toEqual({
      nodes: [{ id: 1 }],
    })

    expect(receivedScheme.proxy).toEqual({
      source: 10,
    })

    expect(currentScheme.data).toEqual({
      nodes: [],
    })

    expect(result).toBe(updatedScheme)
    expect(manager.getState().editorScheme).toBe(updatedScheme)
    expect(manager.getState().selectedScheme).toBe(updatedScheme)
  })

  test('удаляет схему и очищает состояние', async () => {
    let removedId = null

    const currentScheme = createScheme({
      id: 12,
    })

    const schemesManager = {
      find: async () => [
        {
          id: 20,
          name: 'Оставшаяся схема',
        },
      ],
      get: async () => currentScheme,

      remove: async (id) => {
        removedId = id
        return { removed: true }
      },
    }

    const manager = new SchemesExplorerManager()

    manager.startDetailLoading(12)
    manager.finishDetailLoading(currentScheme)
    manager.setEditorScheme(currentScheme)

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      unitId: 1,
      userId: 22,
    })

    const result = await presenter.removeScheme(currentScheme)

    expect(result).toEqual({
      removed: true,
    })

    expect(removedId).toBe(12)
    expect(manager.getState().selectedId).toBeNull()
    expect(manager.getState().selectedScheme).toBeNull()
    expect(manager.getState().editorScheme).toBeNull()

    expect(manager.getState().items).toEqual([
      {
        id: 20,
        name: 'Оставшаяся схема',
      },
    ])
  })

  test('восстанавливает и сохраняет раскрытые ветки дерева', async () => {
    let savedOpenIds = null

    const storage = {
      getOpenIds: () => ['1', '2'],

      saveOpenIds: (openIds) => {
        savedOpenIds = [...openIds]
      },
    }

    const schemesManager = {
      find: async () => [],
      get: async () => null,
    }

    const manager = new SchemesExplorerManager()

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      unitId: 1,
      storage,
    })

    await presenter.initialize()

    expect(manager.getState().openIds).toEqual(['1', '2'])

    presenter.toggleOpenId(2)

    expect(manager.getState().openIds).toEqual(['1'])
    expect(savedOpenIds).toEqual(['1'])

    presenter.toggleOpenId(3)

    expect(manager.getState().openIds).toEqual(['1', '3'])
    expect(savedOpenIds).toEqual(['1', '3'])
  })

  test('изменяет и сохраняет ширину боковой панели', () => {
    let savedWidth = null

    const storage = {
      getOpenIds: () => [],
      getSidebarWidth: () => 300,

      saveSidebarWidth: (width) => {
        savedWidth = width
      },
    }

    const schemesManager = {
      find: async () => [],
      get: async () => null,
    }

    const manager = new SchemesExplorerManager()

    const presenter = new SchemesExplorerPresenter({
      manager,
      schemesManager,
      unitId: 1,
      storage,
    })

    presenter.restoreSidebarWidth()

    expect(manager.getState().sidebarWidth).toBe(300)

    presenter.startSidebarResizing()
    presenter.resizeSidebar(350, 0, 1200)

    expect(manager.getState().sidebarWidth).toBe(350)
    expect(manager.getState().isSidebarResizing).toBe(true)

    presenter.stopSidebarResizing()

    expect(manager.getState().isSidebarResizing).toBe(false)
    expect(savedWidth).toBe(350)
  })

  test('управляет окнами и контекстным меню', () => {
    const scheme = createScheme({
      id: 12,
    })

    const manager = new SchemesExplorerManager()

    manager.startDetailLoading(12)
    manager.finishDetailLoading(scheme)

    const presenter = new SchemesExplorerPresenter({
      manager,

      schemesManager: {
        find: async () => [],
        get: async () => null,
      },

      unitId: 1,
    })

    presenter.openContextMenu(
      {
        clientX: 100,
        clientY: 200,
      },
      scheme,
    )

    expect(manager.getState().contextMenu).toEqual({
      x: 100,
      y: 200,
      item: scheme,
    })

    presenter.closeContextMenu()

    expect(manager.getState().contextMenu).toBeNull()

    presenter.openProfile()
    expect(manager.getState().isProfileOpen).toBe(true)

    presenter.closeProfile()
    expect(manager.getState().isProfileOpen).toBe(false)

    presenter.openCreate(scheme)
    expect(manager.getState().isCreateOpen).toBe(true)
    expect(manager.getState().createParentScheme).toBe(scheme)

    presenter.closeCreate()
    expect(manager.getState().isCreateOpen).toBe(false)

    presenter.openEditor()
    expect(manager.getState().editorScheme).toBe(scheme)

    presenter.closeEditor()
    expect(manager.getState().editorScheme).toBeNull()
  })
})

describe('SchemeTreeModel', () => {
  const root = {
    id: 1,
    parent: null,
    name: 'Подстанция',
  }

  const child = {
    id: 2,
    parent: 1,
    name: 'Секция',
  }

  const nested = {
    id: 3,
    parent: 2,
    name: 'Щит управления',
  }

  const secondRoot = {
    id: 4,
    parent: null,
    name: 'Котельная',
  }

  test('строит иерархию схем', () => {
    const model = new SchemeTreeModel([root, child, nested, secondRoot])

    const tree = model.build()

    expect(tree).toHaveLength(2)

    expect(tree[0].item).toBe(root)
    expect(tree[0].children[0].item).toBe(child)
    expect(tree[0].children[0].children[0].item).toBe(nested)

    expect(tree[1].item).toBe(secondRoot)
  })

  test('при поиске сохраняет родителей найденной схемы', () => {
    const model = new SchemeTreeModel([root, child, nested, secondRoot])

    const tree = model.build('щит')

    expect(tree).toHaveLength(1)
    expect(tree[0].item).toBe(root)
    expect(tree[0].children[0].item).toBe(child)
    expect(tree[0].children[0].children[0].item).toBe(nested)
  })

  test('возвращает схемы в порядке отображения дерева', () => {
    const model = new SchemeTreeModel([root, child, nested, secondRoot])

    const orderedIds = model.getOrdered().map((item) => item.id)

    expect(orderedIds).toEqual([1, 2, 3, 4])
  })
})

describe('SchemesExplorerStorage', () => {
  test('читает и сохраняет раскрытые ветки в общем состоянии', () => {
    let systemState = {
      schemes: {
        treeOpenIds: [1, '2'],
        selectedSchemeId: 12,
      },
    }

    const storage = new SchemesExplorerStorage({
      getState: () => systemState,

      updateState: (updater) => {
        systemState = updater(systemState)
        return systemState
      },
    })

    expect(storage.getOpenIds()).toEqual(['1', '2'])

    const savedIds = storage.saveOpenIds([3, '4'])

    expect(savedIds).toEqual(['3', '4'])
    expect(systemState.schemes.treeOpenIds).toEqual(['3', '4'])

    expect(storage.getSidebarWidth()).toBe(265)

    const savedWidth = storage.saveSidebarWidth(320)

    expect(savedWidth).toBe(320)
    expect(systemState.schemes.sidebarWidth).toBe(320)
    expect(systemState.schemes.selectedSchemeId).toBe(12)

    // Остальное состояние схем не должно потеряться.
    expect(systemState.schemes.selectedSchemeId).toBe(12)
  })
})

describe('SchemeViewerModel', () => {
  test('получает параметры из proxy и преобразует значения', () => {
    const model = new SchemeViewerModel({
      pump: {
        name: 'Насос',
        incoming: [
          {
            parameterId: 10,
            parameter: 'temperature',
          },
          {
            parameterId: 11,
            parameter: 'enabled',
          },
        ],
      },
    })

    expect(model.getParameterIds()).toEqual(['10', '11'])

    expect(
      model.createValueRows([
        {
          id: 10,
          type: 'float',
          value: '12.5',
        },
        {
          __data: {
            parameterId: 11,
            type: 'bool',
            value: '1',
          },
        },
      ]),
    ).toEqual([
      {
        node: 'Насос',
        parameter: 'temperature',
        value: 12.5,
      },
      {
        node: 'Насос',
        parameter: 'enabled',
        value: true,
      },
    ])
  })

  test('декодирует модель схемы', () => {
    const model = new SchemeViewerModel({})

    expect(
      model.parseSchemeData(
        JSON.stringify({
          nodes: [{ name: 'pump' }],
        }),
      ),
    ).toEqual({
      nodes: [{ name: 'pump' }],
    })
  })

  test('возвращает безопасные значения для неверных данных', () => {
    const model = new SchemeViewerModel('invalid proxy')

    expect(model.getParameterIds()).toEqual([])
    expect(model.parseSchemeData('invalid model')).toEqual({
      nodes: [],
    })
    expect(model.createValueRows(null)).toEqual([])
  })
})

describe('SchemeDataSourceModel', () => {
  const node = {
    name: 'pump',
    exports: {
      temperature: {
        type: 'float',
      },
    },
    invocations: {
      switch: {
        type: 'switch',
      },
    },
  }

  const proxy = {
    pump: {
      name: 'pump',
      incoming: [
        {
          parameter: 'temperature',
          type: 'float',
          parameterId: 10,
        },
      ],
      outgoing: [
        {
          type: 'switch',
          parameterId: 20,
          value: 1,
        },
      ],
    },
  }

  test('подготавливает данные формы и создаёт proxy', () => {
    const model = new SchemeDataSourceModel({
      node,
      proxy,
    })

    expect(model.getFormData()).toEqual({
      incoming: [
        {
          node: 'pump',
          parameter: 'temperature',
          type: 'float',
          parameterId: 10,
        },
      ],
      outgoing: [
        {
          node: 'pump',
          type: 'switch',
          parameterId: 20,
          value: 1,
        },
      ],
    })

    const result = model.createProxy({
      incoming: [
        {
          node: 'pump',
          parameter: 'temperature',
          type: 'float',
          parameterId: 11,
        },
      ],
      outgoing: [],
    })

    expect(result.pump.incoming[0].parameterId).toBe(11)
    expect(result.pump.outgoing).toEqual([])
  })

  test('удаляет настройки узла при пустой форме', () => {
    const model = new SchemeDataSourceModel({
      node,
      proxy,
    })

    const result = model.createProxy({
      incoming: [],
      outgoing: [],
    })

    expect(result.pump).toBeUndefined()
  })
})

describe('SchemeDetailPresenter', () => {
  function createDetailPresenter({ storage = null, schemesManager = {} } = {}) {
    const manager = new SchemeDetailManager()

    const presenter = new SchemeDetailPresenter({
      manager,
      storage,
      schemesManager: {
        getCurrentValues: async () => [],
        subscribeCurrentValues: () => () => {},
        sendCommand: async () => null,
        ...schemesManager,
      },
    })

    return {
      manager,
      presenter,
    }
  }

  test('управляет информационной панелью и сохраняет настройки', () => {
    const saved = {}

    const { manager, presenter } = createDetailPresenter({
      storage: {
        saveInfoOpen(value) {
          saved.isInfoOpen = value
        },

        saveInfoWidth(value) {
          saved.infoWidth = value
        },
      },
    })

    presenter.toggleInfo()

    expect(manager.getState().isInfoOpen).toBe(false)
    expect(saved.isInfoOpen).toBe(false)

    presenter.startResizing()

    presenter.resizeInfo({
      pointerX: 700,
      detailRight: 1000,
      detailWidth: 1200,
    })

    expect(manager.getState().infoWidth).toBe(300)

    presenter.stopResizing()

    expect(manager.getState().isResizing).toBe(false)
    expect(saved.infoWidth).toBe(300)
  })

  test('находит команду в proxy и отправляет её', async () => {
    let receivedCommand = null

    const { manager, presenter } = createDetailPresenter({
      schemesManager: {
        sendCommand: async (command) => {
          receivedCommand = command

          return {
            success: true,
          }
        },
      },
    })

    const result = await presenter.handleSchemeEvent(
      {
        type: 'toggle',
        target: {
          name: 'pump',
        },
      },
      {
        proxy: {
          pump: {
            name: 'pump',
            incoming: [],
            outgoing: [
              {
                type: 'toggle',
                parameterId: 44,
                value: 1,
              },
            ],
          },
        },
      },
    )

    expect(receivedCommand).toEqual({
      parameterId: 44,
      value: 1,
    })

    expect(result).toEqual({
      success: true,
    })

    expect(manager.getState().commandError).toBe('')
  })
})

describe('SchemeDetailStorage', () => {
  test('хранит настройки отдельно для каждой схемы', () => {
    let systemState = {
      schemes: {
        treeOpenIds: ['1'],
        viewerBySchemeId: {
          12: {
            isInfoOpen: false,
            infoWidth: 420,
          },
          13: {
            isInfoOpen: true,
            infoWidth: 360,
          },
        },
      },
    }

    const storage = new SchemeDetailStorage({
      schemeId: 12,

      getState: () => systemState,

      updateState: (updater) => {
        systemState = updater(systemState)

        return systemState
      },
    })

    expect(storage.getSettings()).toEqual({
      isInfoOpen: false,
      infoWidth: 420,
    })

    storage.saveInfoOpen(true)
    storage.saveInfoWidth(310)

    expect(systemState.schemes.viewerBySchemeId['12']).toEqual({
      isInfoOpen: true,
      infoWidth: 310,
    })

    expect(systemState.schemes.viewerBySchemeId['13']).toEqual({
      isInfoOpen: true,
      infoWidth: 360,
    })

    expect(systemState.schemes.treeOpenIds).toEqual(['1'])
  })
})

describe('SchemesManager current values', () => {
  test('нормализует идентификаторы и получает значения', async () => {
    let receivedIds = null

    const manager = new SchemesManager(
      createRemoteAPI({
        getCurrentValues: async (ids) => {
          receivedIds = ids

          return {
            first: {
              id: 10,
              value: '12.5',
            },
            second: {
              id: 11,
              value: '1',
            },
          }
        },
      }),
    )

    const result = await manager.getCurrentValues(['10', 10, 11])

    expect(receivedIds).toEqual([10, 11])

    expect(result).toEqual([
      {
        id: 10,
        value: '12.5',
      },
      {
        id: 11,
        value: '1',
      },
    ])
  })

  test('создаёт и удаляет подписку на значения', () => {
    let receivedListener = null
    let isUnsubscribed = false

    const manager = new SchemesManager(
      createRemoteAPI({
        subscribeCurrentValues(listener) {
          receivedListener = listener

          return () => {
            isUnsubscribed = true
          }
        },
      }),
    )

    const listener = () => {}
    const unsubscribe = manager.subscribeCurrentValues(listener)

    expect(receivedListener).toBe(listener)

    unsubscribe()

    expect(isUnsubscribed).toBe(true)
  })

  test('проверяет и отправляет команду схемы', async () => {
    let receivedCommand = null

    const manager = new SchemesManager(
      createRemoteAPI({
        sendCommand: async (command) => {
          receivedCommand = command

          return {
            success: true,
          }
        },
      }),
    )

    const result = await manager.sendCommand({
      parameterId: '44',
      value: 0,
    })

    expect(receivedCommand).toEqual({
      parameterId: 44,
      value: 0,
    })

    expect(result).toEqual({
      success: true,
    })

    expect(() =>
      manager.sendCommand({
        parameterId: null,
        value: 1,
      }),
    ).toThrow('Scheme command parameter is required.')
  })
})

describe('SchemeProfileFormPresenter', () => {
  test('подготавливает и сохраняет профиль схемы', async () => {
    let receivedProfile = null

    const manager = new SchemeProfileFormManager({
      name: '  Схема  ',
      description: '  Описание  ',
    })

    const presenter = new SchemeProfileFormPresenter({
      manager,

      onSave: async (profile) => {
        receivedProfile = profile

        return {
          id: 12,
          ...profile,
        }
      },
    })

    const result = await presenter.submit()

    expect(receivedProfile).toEqual({
      name: 'Схема',
      description: 'Описание',
    })

    expect(result).toEqual({
      id: 12,
      name: 'Схема',
      description: 'Описание',
    })

    expect(manager.getState().isSaving).toBe(false)
    expect(manager.getState().error).toBe('')
  })

  test('не сохраняет профиль без названия', async () => {
    let saveCalls = 0

    const manager = new SchemeProfileFormManager({
      name: '   ',
      description: 'Описание',
    })

    const presenter = new SchemeProfileFormPresenter({
      manager,

      onSave: async () => {
        saveCalls += 1

        return {}
      },
    })

    const result = await presenter.submit()

    expect(result).toBeNull()
    expect(saveCalls).toBe(0)
    expect(manager.getState().error).toBeTruthy()
    expect(manager.getState().isSaving).toBe(false)
  })
})
