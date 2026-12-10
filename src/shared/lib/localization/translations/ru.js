export default {
  product: {
    name: '4Z-Диспетчер',
  },

  mobileNotice: {
    message:
      'Текущее разрешение экрана не соответствует минимальным требованиям приложения.',
  },

  common: {
    actions: {
      close: 'Закрыть',
      save: 'Сохранить',
      confirm: 'ОК',
      add: 'Добавить',
      cancel: 'Отмена',
      configure: 'Настроить',
      retry: 'Повторить',
      delete: 'Удалить',
    },

    status: {
      saved: 'Сохранено',
      loading: 'Загрузка',
      saving: 'Сохранение...',
    },

    boolean: {
      yes: 'Да',
      no: 'Нет',
    },
  },

  language: {
    label: 'Язык',
    auto: 'Системный',
    ru: 'Русский',
    en: 'Английский',
  },

  schemes: {
    zoomLabel: 'Масштаб',
    sidebar: {
      searchPlaceholder: 'Поиск',
      empty: 'Ничего не найдено',
      collapse: 'Свернуть',
      expand: 'Развернуть',
      untitled: 'Без названия',
    },
    contextMenu: {
      create: 'Новая схема',
      edit: 'Редактировать',
      rename: 'Переименовать',
      addToWidget: 'Добавить в виджет',
      removeFromWidget: 'Убрать из виджета',
      remove: 'Удалить',
    },
    profileForm: {
      editTitle: 'Редактирование схемы',
      createTitle: 'Новая схема',
      createInTitle: 'Новая схема в «{{name}}»',

      fields: {
        name: 'Название',
        description: 'Описание',
      },
      errors: {
        nameRequired: 'Введите название схемы',
        save: 'Не удалось сохранить схему',
      },
    },

    emptyState: {
      selectFromList: 'Выберите схему из списка',
    },

    editor: {
      back: 'Назад',
      title: 'Редактор схем: {{name}}',
      windows: {
        parameterPicker: 'Выбор параметра',
        dataSource: 'Источник данных',
        exportModel: 'Экспорт модели данных',
      },
    },

    errors: {
      listLoad: 'Не удалось загрузить схемы',
      unitRequired: 'Не указано подразделение для загрузки схем',
      detailLoad: 'Не удалось загрузить схему',
      schemeRequired: 'Схема не выбрана',
      update: 'Не удалось изменить схему',
      create: 'Не удалось создать схему',
      editorSchemeRequired: 'Редактируемая схема не выбрана',
      save: 'Не удалось сохранить схему',
      remove: 'Не удалось удалить схему',
      commandNotAssigned: 'Команда не назначена',
      commandSend: 'Не удалось отправить команду',
    },

    confirmations: {
      removeWithChildren:
        'Удалить схему «{{name}}» и все её дочерние элементы?',
    },
  },

  maintenance: {
    demoNotice:
      'Демонстрационные работы. Изменения действуют до закрытия вкладки.',
    empty: 'Регламентные работы отсутствуют',
    unknownName: 'Работа без названия',
    viewLabel: 'Вид отображения',
    previousMonth: 'Предыдущий месяц',
    nextMonth: 'Следующий месяц',
    dragHint:
      'Перетащите работу в нужную колонку или выберите статус в карточке.',
    emptyColumn: 'Перетащите работу сюда',
    timelineEmpty: 'За выбранный месяц с учётом фильтров работ нет',
    views: {
      cards: 'Карточки',
      timeline: 'Временная шкала',
      board: 'Доска',
    },
    statuses: {
      upcoming: 'Предстоящая',
      in_progress: 'В работе',
      completed: 'Завершена',
      progress: 'В работе',
      done: 'Завершена',
    },
    fields: {
      name: 'Работа',
      date: 'Дата',
      level: 'Важность',
      status: 'Статус',
    },
    loading: 'Загрузка регламентных работ...',
    refresh: 'Обновить',
    boardUnavailable: 'Доска пока недоступна',
    emptyPage: 'Регламентных работ пока нет',
    previousPage: 'Назад',
    nextPage: 'Далее',
    page: 'Страница {{number}}',
    timelinePageNotice: 'Показаны даты работ с текущей страницы списка.',
    withoutDate: 'Без даты: {{count}}. Эти работы доступны в виде карточек.',
    errors: {
      load: 'Не удалось загрузить регламентные работы',
      scopeRequired: 'Не определена организация или связанное оборудование',
      invalidResponse: 'Сервер вернул некорректный список работ',
    },
    add: 'Добавить работу',
    create: {
      title: 'Добавление регламентной работы',
      typeTitle: 'Новый тип работ для организации',
      type: 'Тип работы',
      chooseType: 'Выберите тип работы',
      typesLoading: 'Обновление типов работ...',
      typesFailed: 'Не удалось загрузить типы работ',
      typesEmpty: 'Типы работ пока отсутствуют. Создайте новый тип.',
      moreTypes: 'Обновить типы',
      newType: 'Новый тип',
      name: 'Название',
      description: 'Описание',
      date: 'Дата и время',
      save: 'Создать работу',
      saveType: 'Создать тип',
      sending: 'Сохранение...',
      nameRequired: 'Введите название',
      typeRequired: 'Выберите тип работы',
      invalidDate: 'Указана некорректная дата',
      failed: 'Не удалось сохранить данные',
      typeForbidden: 'Добавлять типы работ может только администратор.',
      typesEmptyForUser:
        'Типы работ пока отсутствуют. Обратитесь к администратору.',
    },
    manage: {
      types: 'Типы работ',
      typeDetails: 'Тип регламентной работы',
      backTypes: 'К списку типов',
      edit: 'Редактировать',
      editWork: 'Редактирование работы',
      editType: 'Редактирование типа',
      save: 'Сохранить',
      remove: 'Удалить',
      removing: 'Удаление...',
      denied: 'Управление типами доступно только администратору.',
      emptyTypes: 'Типы работ пока отсутствуют.',
      emptyForAdmin:
        'Типов пока нет. Вернитесь к списку работ и откройте раздел «Типы работ».',
      scope: 'Справочник',
      shared: 'Общий для всех организаций',
      organization: 'Тип организации',
      loadFailed: 'Не удалось загрузить данные.',
      notFound: 'Запись удалена или больше недоступна.',
      removeFailed: 'Не удалось удалить запись.',
      deleteNotConfirmed:
        'Сервер не подтвердил мягкое удаление работы. Обновите список и проверьте запись.',
      confirmWork: 'Удалить работу «{{name}}»?',
      confirmType: 'Удалить тип «{{name}}»?',
      confirmSharedType:
        'Удалить общий тип «{{name}}»? Этот тип доступен всем организациям.',
    },
    filters: {
      search: 'Название работы',
      searchPlaceholder: 'Поиск по названию',
      allTypes: 'Все типы',
      allStatuses: 'Все статусы',
      from: 'Дата с',
      to: 'Дата по',
      reset: 'Сбросить фильтры',
      invalidRange: 'Дата начала не может быть позже даты окончания.',
      noResults: 'По выбранным условиям работы не найдены.',
      found: 'Найдено: {{count}}',
      typeFallback: 'Тип #{{id}}',
      period: 'Период',
      periodPlaceholder: 'Выберите период',
      clearPeriod: 'Очистить период',
    },
    details: {
      title: 'Регламентная работа',
      back: 'К списку работ',
      open: 'Открыть работу: {{name}}',
      noDescription: 'Описание не указано.',
      loadFailed: 'Не удалось загрузить работу. Попробуйте ещё раз.',
      notFound: 'Работа удалена или больше недоступна.',
    },
  },

  malfunctions: {
    views: {
      label: 'Вид отображения неисправностей',
      list: 'Список',
      board: 'Доска',
    },
    board: {
      hint: 'Перетащите карточку за значок ⠿ или выберите статус в списке.',
      saving: 'Сохранение статуса...',
      emptyColumn: 'Перетащите неисправность сюда',
      unknownState: 'Неизвестный статус',
      open: 'Открыть неисправность: {{name}}',
    },

    actions: {
      add: 'Добавить неисправность',
    },

    list: {
      loading: 'Загрузка неисправностей...',
      empty: 'Неисправности отсутствуют',
      unknownName: 'Неисправность без названия',

      filters: {
        period: 'Период',
        periodPlaceholder: 'Выберите период',
        level: 'Уровень важности',
        state: 'Статус',
        allLevels: 'Все уровни',
        allStates: 'Все статусы',
        apply: 'Применить',
        reset: 'Сбросить',
        invalidPeriod: 'Начальная дата не может быть позже конечной',
      },

      columns: {
        id: 'ID',
        name: 'Неисправность',
        level: 'Уровень',
        state: 'Статус',
        date: 'Дата',
        actions: 'Действия',
      },
    },

    create: {
      title: 'Добавление неисправности',
      typePlaceholder: 'Выберите тип неисправности',
      typesLoading: 'Загрузка типов...',
      typesEmpty: 'Доступные типы неисправностей отсутствуют',
      cancel: 'Отмена',
      submit: 'Создать',
      sending: 'Создание...',
      submitDisabled: 'Отправка будет подключена после проверки API',
      levelPlaceholder: 'Выберите уровень важности',
      datePlaceholder: 'Выберите дату и время',
      timeCaption: 'Время',

      fields: {
        type: 'Тип неисправности',
        name: 'Наименование',
        description: 'Описание',
        level: 'Уровень важности',
        date: 'Дата возникновения',
        state: 'Начальный статус',
      },
    },

    detail: {
      title: 'Неисправность №{{id}}',
      loading: 'Загрузка информации о неисправности...',

      fields: {
        id: 'ID',
        name: 'Наименование',
        description: 'Описание',
        type: 'Тип неисправности',
        level: 'Уровень важности',
        state: 'Статус',
        date: 'Дата возникновения',
        unit: 'Организация',
        part: 'Оборудование',
        component: 'Компонент',
        parent: 'Родительское оборудование',
        source: 'Источник',
        message: 'Сообщение',
      },
    },

    states: {
      detected: 'Обнаружена',
      inProgress: 'В работе',
      resolved: 'Устранена',
      closed: 'Закрыта',
    },

    stateActions: {
      inProgress: 'В работу',
      resolved: 'Устранить',
      closed: 'Закрыть',
    },

    errors: {
      listLoad: 'Не удалось загрузить неисправности',
      typesLoad: 'Не удалось загрузить типы неисправностей',
      create: 'Не удалось создать неисправность',
      typeRequired: 'Выберите тип неисправности',
      invalidDate: 'Указана некорректная дата',
      nameRequired: 'Введите наименование неисправности',
      descriptionRequired: 'Введите описание неисправности',
      levelInvalid: 'Выберите уровень важности от 1 до 10',
      detailLoad: 'Не удалось загрузить информацию о неисправности',
      invalidId: 'Некорректный идентификатор неисправности',
      stateInvalid: 'Некорректный статус неисправности',
      stateUpdate: 'Не удалось изменить статус неисправности',
    },
  },

  malfunctionTypes: {
    actions: {
      open: 'Типы неисправностей',
      add: 'Добавить тип',
    },

    list: {
      title: 'Типы неисправностей',
      loading: 'Загрузка типов неисправностей...',
      empty: 'Типы неисправностей отсутствуют',
      back: 'Назад к неисправностям',
      edit: 'Редактировать',
      remove: 'Удалить',
      removing: 'Удаление...',
      confirmRemove: 'Удалить выбранный тип неисправности?',

      columns: {
        name: 'Наименование',
        description: 'Описание',
        level: 'Уровень важности',
        actions: 'Действия',
      },
    },

    create: {
      title: 'Добавление типа неисправности',
      cancel: 'Отмена',
      submit: 'Создать тип',
      sending: 'Создание...',

      fields: {
        name: 'Наименование',
        description: 'Описание',
        level: 'Уровень важности',
      },
    },

    edit: {
      title: 'Редактирование типа неисправности',
      loading: 'Загрузка типа неисправности...',
      submit: 'Сохранить',
      sending: 'Сохранение...',
    },

    errors: {
      invalidUnit: 'Не удалось определить организацию',
      nameRequired: 'Введите наименование типа неисправности',
      levelInvalid: 'Выберите уровень важности от 1 до 10',
      create: 'Не удалось создать тип неисправности',
      listLoad: 'Не удалось загрузить типы неисправностей',
      invalidId: 'Некорректный идентификатор типа неисправности',
      remove: 'Не удалось удалить тип неисправности',
      load: 'Не удалось загрузить тип неисправности',
      update: 'Не удалось сохранить тип неисправности',
    },
  },

  cameras: {
    refresh: 'Обновить',
    loading: 'Загрузка видеокамер…',
    empty: 'На этой странице видеокамер нет.',
    previous: 'Назад',
    next: 'Далее',
    page: 'Страница {{page}}',
    enabled: 'Включена',
    disabled: 'Отключена',
    unknown: 'Не указан',
    columns: {
      name: 'Название',
      ip: 'IP-адрес',
      port: 'RTSP-порт',
      description: 'Описание',
      status: 'Состояние настройки',
    },
    errors: {
      context: 'Не удалось определить оборудование или подразделение.',
      connection: 'Нет соединения с сервером. Повторите запрос позже.',
      timeout: 'Сервер не ответил вовремя.',
      unauthorized: 'Нет авторизации. Войдите в систему повторно.',
      load: 'Не удалось загрузить видеокамеры.',
      format: 'Сервер вернул неожиданный формат списка камер.',
    },
    filters: {
      search: 'Название камеры',
      searchPlaceholder: 'Введите название',
      status: 'Состояние настройки',
      all: 'Все',
      enabled: 'Включённые',
      disabled: 'Отключённые',
      apply: 'Найти',
      reset: 'Сбросить',
      empty: 'По выбранным условиям на этой странице камер нет.',
    },
    preview: {
      stop: 'Остановить просмотр',
      play: 'Воспроизвести',
      error: 'Не удалось открыть видео. Код: {{code}}',
      status: {
        idle: 'Нажмите «Вызвать камеру», чтобы открыть тестовое видео.',
        inviting: 'Запрашиваем видео у эмулятора…',
        negotiating: 'Настраиваем видеосоединение…',
        connecting: 'Ожидаем видео…',
        playing: 'Видео воспроизводится',
        playbackBlocked:
          'Браузер заблокировал автозапуск. Нажмите «Воспроизвести».',
      },
    },
    form: {
      emulatorTitle: 'Тестовый режим: эмулятор',
      emulatorHint:
        'Все карточки используют один тестовый источник. Настройки камеры из формы не передаются эмулятору.',
      emulatorTarget: 'Узел: {{uid}}. Источник: {{camera}}.',
      emulatorPending:
        'Тестовый источник настроен. Подключение WebRTC ещё не реализовано.',
      emulatorInvalidConfig:
        'Укажите UID тестового узла и имя источника в настройках эмулятора.',
      previewMissingEquipmentUid:
        'У станции отсутствует UID для подключения к пограничному ПК.',
      add: 'Добавить видеокамеру',
      createTitle: 'Создание видеокамеры',
      editTitle: 'Редактирование видеокамеры',
      editCamera: 'Редактировать камеру «{{name}}»',
      loading: 'Загрузка параметров камеры…',
      newPassword: 'Новый пароль',
      passwordHint: 'Оставьте поле пустым, чтобы сохранить текущий пароль.',
      preview: 'Предпросмотр',
      previewCreate: 'Сначала сохраните камеру.',
      previewUnavailable: 'Подключение предпросмотра ещё не настроено.',
      call: 'Вызвать камеру',
      fields: {
        name: 'Название',
        ip: 'IP-адрес',
        port: 'RTSP-порт',
        path: 'RTSP-путь',
        login: 'Логин',
        password: 'Пароль',
        description: 'Описание',
        enabled: 'Состояние настройки',
      },
      errors: {
        load: 'Не удалось загрузить параметры камеры.',
        save: 'Не удалось сохранить камеру.',
        nameRequired: 'Введите название камеры.',
        ipInvalid: 'Введите корректный IPv4-адрес.',
        portInvalid: 'Порт должен быть целым числом от 1 до 65535.',
        enabledRequired: 'Выберите состояние камеры.',
        notFound: 'Камера не найдена.',
        invalidData: 'Сервер отклонил данные. Проверьте заполненные поля.',
      },
    },
  },

  equipment: {
    sidebar: {
      searchPlaceholder: 'Поиск',
      empty: 'Ничего не найдено',
      collapse: 'Свернуть',
      expand: 'Развернуть',
      untitled: 'Без названия',
    },

    emptyState: {
      selectFromList: 'Выберите оборудование из списка',
    },

    detail: {
      back: 'Назад',

      tabs: {
        equipment: {
          overview: 'Обзор',
          options: 'Свойства',
          certificates: 'Сертификаты',
          events: 'События',
          cameras: 'Видеокамеры',
        },

        sensor: {
          overview: 'Информация',
          options: 'Дополнительно',
          parameters: 'Параметры',
          events: 'События',
          malfunctions: 'Неисправности',
          maintenance: 'Регламентные работы',
        },
      },

      placeholders: {
        parameters: 'Параметры отсутствуют',
        certificates: 'Сертификаты отсутствуют',
        events: 'События отсутствуют',
        default: 'Данные отсутствуют',
        malfunctions: 'Неисправности отсутствуют',
      },

      parameters: {
        loading: 'Загрузка параметров...',
        viewLabel: 'Вид параметров',
        list: 'Список',
        cards: 'Карточки',
      },

      fields: {
        id: 'ID',
        serialNumber: 'Серийный номер',
        model: 'Модель',
        manufactureDate: 'Дата производства',
        saleDate: 'Дата продажи',
        name: 'Название',
        organization: 'Организация',
        modelType: 'Тип модели',
        portable: 'Переносное',
        description: 'Описание',
        location: 'Расположение',
        documentation: 'Документация',
        number: 'Номер',
        macAddress: 'MAC-адрес',
        manufacturer: 'Производитель',
        firmwareVersion: 'Версия ПО',
        equipment: 'Оборудование',
        uin: 'UIN',
        errors: 'Ошибки',
      },

      certificate: {
        title: 'Сертификат #{{id}}',

        fields: {
          id: 'ID',
          date: 'Дата',
          certificateAuthority: 'Центр сертификации',
          expiry: 'Срок действия',
          type: 'Тип',
          state: 'Состояние',
          node: 'Узел',
          subject: 'Владелец',
          issuer: 'Издатель',
          serialNumber: 'Серийный номер',
        },
      },

      event: {
        title: 'Событие #{{id}}',

        fields: {
          id: 'ID',
          time: 'Время',
          level: 'Уровень',
          message: 'Сообщение',
          qualityOfService: 'Качество обслуживания',
          sourceId: 'ID источника',
          sourceType: 'Тип источника',
          eventType: 'Тип события',
        },
      },

      overview: {
        defaultGroupName: 'Параметры',
        schemeNotAssigned: 'Схема не назначена',

        columns: {
          id: 'ID',
          parameter: 'Параметр',
          property: 'Свойство',
          type: 'Тип',
          unit: 'Ед.',
        },
      },
    },

    errors: {
      treeLoad: 'Не удалось загрузить оборудование',
      unitRequired: 'Не указан объект для загрузки оборудования',
      userRequired: 'Не указан пользователь для проверки доступа',
      invalidItem: 'Неверный тип элемента оборудования',
      detailLoad: 'Не удалось загрузить данные оборудования',
      parametersLoad: 'Не удалось загрузить параметры датчика',
      invalidUnit: 'Не удалось определить организацию',
      invalidEquipment: 'Не удалось определить оборудование',
    },
  },

  archive: {
    parameterPicker: {
      title: 'Выбор параметра',
      alreadyAdded: 'Этот параметр уже добавлен',
    },
    parameters: {
      defaultName: 'Параметр {{id}}',
    },
    sidebar: {
      searchPlaceholder: 'Поиск',
      empty: 'Наборы данных отсутствуют',
      collapse: 'Свернуть',
      expand: 'Развернуть',
      untitled: 'Без названия',
    },
    contextMenu: {
      create: 'Новый набор данных',
      edit: 'Редактировать',
      remove: 'Удалить',
    },
    profileForm: {
      createTitle: 'Создание набора данных',
      editTitle: 'Редактирование набора данных',
      createInTitle: 'Новый набор в «{{name}}»',

      fields: {
        parent: 'Родитель',
        name: 'Название',
        description: 'Описание',
      },

      errors: {
        nameRequired: 'Введите название набора данных',
        invalidParent: 'Некорректный родительский набор данных',
        save: 'Не удалось сохранить набор данных',
      },

      removeParent: 'Убрать родителя',
    },

    emptyState: {
      selectFromList: 'Выберите набор данных из списка',
    },

    confirmations: {
      removeWithChildren:
        'Удалить набор данных «{{name}}» и все его дочерние элементы?',
    },

    errors: {
      listLoad: 'Не удалось загрузить наборы данных',
      unitRequired: 'Не указано подразделение для загрузки аналитики',
      detailLoad: 'Не удалось загрузить набор данных',
      create: 'Не удалось создать набор данных',
      remove: 'Не удалось удалить набор данных',
      datasetRequired: 'Набор данных для редактирования не выбран',
      update: 'Не удалось изменить набор данных',
      valuesLoad: 'Не удалось загрузить значения аналитики',
      settingsApply: 'Не удалось применить настройки аналитики',
      parametersSave: 'Не удалось сохранить параметры аналитики',
      invalidParameter: 'Выбран некорректный параметр',
      parameterAlreadyAdded: 'Этот параметр уже добавлен',
      parameterReplace: 'Не удалось заменить параметр',
      parameterRemove: 'Не удалось удалить параметр',
    },

    table: {
      time: 'Время',
      addParameter: 'Добавить параметр',
      parameterActions: 'Действия с параметром',
      noParameters: 'Параметры не добавлены',
      noData: 'За выбранный период данные отсутствуют',
    },

    parameterMenu: {
      replace: 'Изменить',
      remove: 'Удалить',
    },

    filters: {
      sourceLabel: 'Источник данных',
      period: {
        label: 'Период:',
        placeholder: 'Выберите период',
        from: 'От:',
        to: 'До:',
      },

      actions: {
        refresh: 'Показать данные',
        previous: 'Назад',
        next: 'Далее',
      },

      page: 'Страница',

      report: {
        openSavedSettingsTitle: 'Открыть сохранённые настройки отчёта',
        configureNewTitle: 'Настроить новый отчёт',
        editSettings: 'Изменить настройки отчёта',
        configure: 'Настроить отчёт',
        exportTitle: 'Сформировать и скачать PDF',
        configureFirstTitle: 'Сначала настройте отчёт',
        exporting: 'Формирование…',
        export: 'Экспорт PDF',
        progress: {
          loading: 'Загрузка данных — примерно {{percent}}%',
          building: 'Формирование PDF — примерно {{percent}}%',
          ready: 'PDF готов — {{percent}}%',
        },
      },
      notifications: {
        ready: 'Отчёт готов и скачан',
        failed: 'Не удалось сформировать отчёт',
      },
    },

    chart: {
      noParameters: 'Параметры не добавлены',
      noData: 'За выбранный период данные для графика отсутствуют',

      axes: {
        time: 'Дата и время',
        value: 'Значение',
      },

      toolbar: {
        title: 'График',
        zoom: 'Приблизить область',
        pan: 'Перемещение',
        reset: 'Сбросить масштаб',
        hint: 'Выделите область для приближения. Колесо мыши — масштаб, двойной щелчок — сброс.',
      },

      menu: {
        hide: 'Скрыть',
        show: 'Отобразить',
        stepped: 'Ступенчатый',
        linear: 'Линейный',
      },
    },

    reportSettings: {
      title: 'Настройка отчёта',

      defaults: {
        datasetName: 'аналитические данные',
        reportTitle: 'Отчёт: {{datasetName}}',
      },

      fields: {
        reportTitle: 'Название отчёта',
        fileName: 'Имя PDF-файла',
        dateStart: 'Начало периода',
        dateFinish: 'Окончание периода',
        displayName: 'Название в отчёте',
      },

      validation: {
        parametersInvalid: 'Параметры отчёта указаны некорректно.',
        parameterRequired: 'Выберите хотя бы один параметр.',
        parameterInvalid: 'В отчёте присутствует некорректный параметр.',
        parameterDuplicate:
          'Один параметр не может быть добавлен в отчёт несколько раз.',
        parameterNamesRequired:
          'Укажите названия для всех выбранных параметров.',
        parameterNameTooLong:
          'Название параметра не должно быть длиннее {{max}} символов.',

        reportTitleRequired: 'Введите название отчёта.',
        reportTitleTooLong:
          'Название отчёта не должно быть длиннее {{max}} символов.',

        fileNameRequired: 'Введите имя файла.',
        fileNameTooLong: 'Имя файла не должно быть длиннее {{max}} символов.',
        fileNameInvalidCharacters: 'Имя файла содержит недопустимые символы.',
        fileNameInvalidEnding:
          'Имя файла не должно заканчиваться точкой или пробелом.',
        fileNameReserved:
          'Это имя файла зарезервировано операционной системой.',

        dateStartInvalid: 'Укажите корректное начало периода.',
        dateFinishInvalid: 'Укажите корректное окончание периода.',
        dateRangeInvalid: 'Окончание периода должно быть позже начала.',
      },

      errors: {
        invalidState: 'Настройки отчёта указаны некорректно.',
        save: 'Не удалось сохранить настройки отчёта.',
      },

      parameters: 'Параметры отчёта',
      noParameters: 'В аналитике нет параметров, доступных для отчёта',
      save: 'Сохранить настройки',
    },

    report: {
      defaults: {
        title: 'Отчёт по аналитическим данным',
        datasetName: 'Без названия',
      },

      errorTitle: 'Не удалось сформировать PDF',

      errors: {
        settingsRequired: 'Сначала настройте и сохраните параметры отчёта.',
        invalidSettings: 'Настройки отчёта указаны некорректно.',
        invalidData: 'Сервер вернул некорректные данные отчёта.',
        build: 'Не удалось сформировать PDF-отчёт.',
      },

      levels: {
        current: 'Недавние данные',
        history: 'Архив',
        longHistory: 'Долгосрочный архив',
        unknown: 'Уровень {{level}}',
      },

      labels: {
        dataset: 'Набор данных',
        description: 'Описание',
        periodStart: 'Начало периода',
        periodEnd: 'Конец периода',
        level: 'Уровень',
        aggregation: 'Агрегация',
        frequency: 'Частота',
        rowCount: 'Строк в отчёте',
        generatedAt: 'Дата формирования',
        time: 'Время',
      },

      sections: {
        parameters: 'Выбранные параметры',
        values: 'Значения',
      },

      warnings: {
        truncated:
          'Количество записей достигло ограничения экспорта — {{count}}. Часть данных могла не попасть в отчёт. Уменьшите выбранный период.',
      },

      empty: {
        noParameters: 'Параметры для формирования отчёта не выбраны.',
        noData: 'За выбранный период данные отсутствуют.',
      },

      footer: {
        page: 'Страница {{pageNumber}} из {{totalPages}}',
      },
    },
  },

  files: {
    title: 'Файлы',
    tabs: {
      label: 'Разделы файлового хранилища',
      files: 'Файлы',
      gallery: 'Галерея',
    },
    views: {
      label: 'Вид отображения',
      list: 'Список',
      tiles: 'Плитка',
      gallery: 'Галерея',
    },
    sections: {
      all: 'Все файлы',
      images: 'Изображения',
    },
    actions: {
      refresh: 'Обновить',
      previous: 'Назад',
      next: 'Далее',
      open: 'Открыть',
    },
    columns: {
      preview: 'Превью',
      name: 'Название',
      type: 'Тип',
      size: 'Размер',
      created: 'Дата загрузки',
    },
    status: {
      checkingAccess: 'Проверяем права доступа…',
      empty: 'Файлы не найдены',
    },
    errors: {
      denied: 'Нет доступа к просмотру файлов',
      access: 'Не удалось проверить права доступа',
      load: 'Не удалось загрузить список файлов',
    },
    pagination: {
      label: 'Страницы списка файлов',
      page: 'Страница {{page}}',
    },
    upload: {
      title: 'Загрузка файлов',
      choose: 'Выбрать файлы',
      submit: 'Загрузить',
      sending: 'Загружаем…',
      limits: 'Изображения — до {{image}}, остальные файлы — до {{other}}.',
      summary: 'Загружено {{count}} из {{total}}',
      status: {
        ready: 'Готов к загрузке',
        uploading: 'Загружается…',
        done: 'Загружен',
        error: 'Ошибка',
        unknown: 'Результат не подтверждён',
      },
      errors: {
        empty: 'Файл пустой',
        imageRequired: 'В галерею можно загружать только изображения',
        read: 'Не удалось прочитать файл',
        tooLarge: 'Превышен допустимый размер файла',
        tooLargeWithLimit: 'Файл слишком большой. Максимум: {{limit}}',
        denied: 'Нет права на загрузку файлов',
        failed: 'Не удалось загрузить файл',
        uncertain:
          'Результат загрузки не подтверждён. Проверьте список перед повторной отправкой.',
      },
      descriptionFiles:
        'Добавьте файлы в хранилище. Можно выбрать несколько сразу.',
      descriptionImages:
        'Добавьте изображения в галерею. Можно выбрать несколько сразу.',
      dropTitle: 'Перетащите файлы сюда',
      dropActive: 'Отпустите, чтобы добавить',
      dropHint: 'или выберите их на устройстве',
      addMore: 'Добавить ещё файлы',
      selected: 'Файлы в очереди',
      removeFromQueue: 'Убрать из очереди: {{name}}',
      emptySelection: 'Файлы ещё не выбраны',
      readySummary: 'Готово к загрузке: {{count}}',
      submitCount: 'Загрузить ({{count}})',
      done: 'Готово',
      success: 'Все файлы загружены',
      imageLimit: 'Максимальный размер изображения — {{image}}.',
      nameLabel: 'Имя файла',
      nameFor: 'Имя для загрузки файла {{name}}',
      invalidName: 'Введите название без разделителей пути.',
    },
    details: {
      title: 'Сведения о файле',
      code: 'UUID',
      download: 'Скачать',
      downloading: 'Скачивание…',
      copy: 'Копировать ссылку',
      copied: 'Скопировано',
      link: 'Ссылка на оригинал',
      previewUnavailable: 'Предпросмотр этого формата пока недоступен',
      previewError: 'Не удалось загрузить предпросмотр',
      copyError: 'Не удалось скопировать. Скопируйте ссылку из поля вручную.',
      downloadError: 'Не удалось скачать файл. Попробуйте открыть оригинал.',
    },
    viewer: {
      open: 'Развернуть изображение',
      previous: 'Предыдущее изображение',
      next: 'Следующее изображение',
      zoomIn: 'Увеличить',
      zoomOut: 'Уменьшить',
      scale: 'Масштаб',
      fit: 'Вписать',
      actualSize: 'Исходный размер',
      imageArea: 'Область просмотра изображения',
      loadError: 'Не удалось загрузить оригинал изображения',
      counter: 'Изображение {{index}} из {{total}}',
      help: '←/→ — изображения · +/− — масштаб · 0 — вписать · 1 — размер 1:1 · Esc — закрыть',
    },
    filters: {
      label: 'Поиск и фильтры файлов',
      search: 'Название',
      searchPlaceholder: 'Поиск по названию файла',
      category: 'Категория',
      all: 'Все категории',
      image: 'Изображения',
      doc: 'Документы',
      archive: 'Архивы',
      apply: 'Найти',
      reset: 'Сбросить',
      empty: 'По заданным условиям файлы не найдены',
      extension: 'Расширение',
      allExtensions: 'Все расширения',
      sort: 'Сортировка',
      newest: 'Сначала новые',
      oldest: 'Сначала старые',
      nameAsc: 'По имени: А–Я',
      nameDesc: 'По имени: Я–А',
    },
    remove: {
      title: 'Удаление файла',
      message: 'Удалить файл «{{name}}»?',
      warning:
        'Удаление затронет места, использующие этот файл. Восстановление через интерфейс не предусмотрено.',
      removing: 'Удаляем…',
      denied: 'Нет права на удаление файла',
      failed: 'Не удалось удалить файл',
      uncertain:
        'Результат удаления не подтверждён. Проверьте список перед повторной попыткой.',
    },
    picker: {
      imageTitle: 'Выбор изображения',
      fileTitle: 'Выбор файла',
      description: 'Найдите нужный файл и нажмите «Выбрать».',
      noSelection: 'Файл не выбран',
      select: 'Выбрать',
      applying: 'Применяем…',
      applyError: 'Не удалось применить выбранный файл',
    },
  },

  dashboard: {
    title: 'Главная',

    editor: {
      addWidget: 'Добавить виджет',
      widgetSettings: 'Настройки виджета «{{title}}»',
      removeWidget: 'Удалить виджет',
    },

    grid: {
      label: 'Виджеты главного экрана',
      empty: 'Виджеты не добавлены',
      compactNotice:
        'Перемещение и изменение размера доступны на широком экране',
    },

    widgets: {
      schemeList: {
        title: 'Схемы',
        description: 'Быстрый доступ к выбранным схемам',
      },

      documentation: {
        title: 'Документация',
        description: 'Быстрый доступ к документам и ссылкам',
      },

      malfunctions: {
        title: 'Неисправности',
        description: 'Существующие неисправности оборудования',
      },

      calendar: {
        title: 'Заметки',
        description: 'Личные заметки по дням',
      },

      maintenanceCalendar: {
        title: 'График регламентных работ',
        description: 'Календарь и список ближайших регламентных работ',
      },
    },

    maintenanceCalendar: {
      demo: 'Демонстрационные данные',
      upcoming: 'Работы на ближайшие 7 дней',
      emptyUpcoming: 'На ближайшие 7 дней работы не запланированы',
      emptyDay: 'На этот день работы не запланированы',
    },

    calendar: {
      notePlaceholder: 'Введите заметку на выбранную дату',
      selectDate: 'Выберите дату',
    },

    schemeList: {
      search: 'Поиск схем',
      loading: 'Загрузка схем...',
      empty: 'Схемы не выбраны',
      notFound: 'Схемы не найдены',

      selected: {
        one: 'Выбрана {{count}} схема',
        few: 'Выбрано {{count}} схемы',
        many: 'Выбрано {{count}} схем',
        other: 'Выбрано {{count}} схемы',
      },

      errors: {
        load: 'Не удалось загрузить схемы',
        unitRequired: 'Не указано подразделение для загрузки схем',
      },
    },

    malfunctionList: {
      loading: 'Загрузка неисправностей...',
      empty: 'Неисправности отсутствуют',
      open: 'Открыть неисправность «{{name}}»',

      fields: {
        level: 'Уровень {{level}}',
      },

      errors: {
        load: 'Не удалось загрузить неисправности',
        unitRequired: 'Не указана организация для загрузки неисправностей',
      },
    },

    documentation: {
      empty: 'Документы не выбраны',
      suggested: 'Рекомендуемые документы',
      notFound: 'Документы не найдены',
      customLinks: 'Пользовательские ссылки',

      fields: {
        title: 'Название',
        url: 'Ссылка',
      },

      actions: {
        addLink: 'Добавить ссылку',
        removeLink: 'Удалить ссылку',
        removeLinkLabel: 'Удалить ссылку «{{title}}»',
      },

      presets: {
        chelzeoSite: 'Сайт ЧЗЭО',
      },

      errors: {
        initialize: 'Не удалось загрузить документы',
        togglePreset: 'Не удалось изменить выбранный документ',
        titleRequired: 'Введите название документа',
        urlRequired: 'Введите адрес документа',
        invalidUrl: 'Введите корректную ссылку HTTP или HTTPS',
        update: 'Не удалось изменить настройки документации',
      },
    },
  },

  about: {
    title: 'О приложении',
    version: 'Версия {{version}}',

    subscription: {
      title: 'Сведения о подписке',
      loading: 'Загрузка сведений о подписках...',
      empty: 'Активные профессиональные подписки отсутствуют',

      fields: {
        type: 'Тип',
        expiresAt: 'Действует до',
        daysRemaining: 'Осталось дней',
      },

      professionalVersion: 'Профессиональная версия',
      noData: 'Нет данных',

      statuses: {
        active: 'Активна',
        pending: 'Ожидает активации',
      },
    },

    releaseTitle: 'Что нового в {{version}}',

    actions: {
      retry: 'Повторить',
    },

    links: {
      product: 'Сайт продукта',
      developer: 'Сайт разработчика',
    },

    errors: {
      loadSubscriptions: 'Не удалось загрузить сведения о подписках.',
    },
  },

  release: {
    notice: {
      title: 'Обновление {{version}}',
      description: 'В этой версии:',
      doNotShowAgain: 'Не показывать снова для этой версии',
      details: 'Подробнее',
    },
  },

  greeting: {
    close: 'Закрыть приветствие',
    welcome: 'Приветствуем вас!',
    tagline: 'Умное управление энергетическими объектами',

    description:
      'Программно-аппаратный комплекс со SCADA-системой для мониторинга, автоматизации и диспетчеризации в едином пространстве.',

    features: {
      remoteControl: 'Дистанционное управление и мониторинг',
      automaticProtection: 'Автоматическое переключение и защита',
      predictiveAnalytics: 'Предиктивная аналитика и диагностика',
      processAutomation: 'Автоматизация трудоёмких процессов',
    },

    doNotShowAgain: 'Больше не показывать',
    start: 'Начать',
  },

  auth: {
    login: {
      modeLabel: 'Тип входа',
      userMode: 'Пользователь',
      adminMode: 'Администратор',

      chooseAccountTitle: 'Выберите аккаунт для входа',
      signInTitle: 'Войдите, чтобы продолжить',
      otherAccount: 'Другая учётная запись',
      switchAccount: 'Сменить аккаунт',

      back: 'Назад',
      backToAccounts: 'Назад к списку учётных записей',

      passwordPlaceholder: 'Пароль',
      showPassword: 'Показать пароль',
      hidePassword: 'Скрыть пароль',

      submit: 'Войти',
      submitting: 'Авторизация...',

      validation: {
        emailRequired: 'Введите адрес электронной почты',
        passwordRequired: 'Введите пароль',
      },

      errors: {
        authorization: 'Ошибка авторизации',
        alreadyAuthorized: 'Пользователь уже авторизован',
        invalidCredentials: 'Неверный логин или пароль',
        tooManyAttempts: 'Превышено число попыток',
        operatorLimitReached: 'Достигнуто максимальное число операторов',
        userDataMissing: 'Сервер не вернул данные пользователя',
        adminAccessDenied: 'У пользователя нет прав администратора',
      },

      messages: {
        passwordChanged: 'Пароль успешно изменён',
        accountCreated: 'Аккаунт успешно создан',
      },
    },
  },

  navigation: {
    main: {
      dashboard: 'Главная',
      schemes: 'Схемы',
      equipment: 'Оборудование',
      analytics: 'Аналитика',
      files: 'Файлы',
    },

    modern: {
      editProfile: 'Редактировать',
      switchAccount: 'Сменить аккаунт',
      theme: 'Тема',
      light: 'Светлая',
      dark: 'Тёмная',
    },

    drawer: {
      defaultUserName: 'Пользователь',
      profile: 'Профиль пользователя',
      applicationSettings: 'Настройки приложения',
      feedback: 'Обратная связь',
      about: 'О приложении',
      logout: 'Выйти',
    },

    admin: {
      profile: 'Профиль',
      sensors: 'Датчики',
      equipment: 'Оборудование',
      users: 'Пользователи',
      organizations: 'Организации',
      securityLog: 'Журнал безопасности',
      settings: 'Настройки',
      defaultUserName: 'Администратор',
    },

    actions: {
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      toggleTheme: 'Переключить тему',
      logout: 'Выйти',
    },
  },

  settings: {
    applicationTitle: 'Настройки приложения',
    timezone: 'Часовой пояс',
    hideUpdateNotice:
      'Не показывать уведомление об обновлении версии {{version}}',

    sections: {
      general: 'Общие',
      notifications: 'Звуки и уведомления',
      schemeHotkeys: 'Горячие клавиши: Схемы',
      datasetHotkeys: 'Горячие клавиши: Аналитика',
    },

    switches: {
      currentInterrupt:
        'Закрывать текущий диалог, когда посетитель покидает сайт',
      dialogClear: 'Удалять диалоги посетителей, покинувших сайт',
      visitorClear: 'Удалять посетителей, покинувших сайт',
      hideGreeting: 'Не показывать окно приветствия',
      noticeSound: 'Включить звуковые уведомления',
      messageSound: 'Звук входящего сообщения',
      systemNotice: 'Включить системные уведомления',
      noticeAccept: 'Другой оператор принял диалог',
    },

    hotkeys: {
      scheme: {
        create: 'Создать схему',
        edit: 'Редактировать схему',
        previous: 'Предыдущая схема',
        next: 'Следующая схема',
        rename: 'Переименовать схему',
        remove: 'Удалить схему',
      },

      dataset: {
        create: 'Создать набор данных',
        edit: 'Редактировать набор данных',
        previous: 'Предыдущий набор данных',
        next: 'Следующий набор данных',
        rename: 'Переименовать набор данных',
        remove: 'Удалить набор данных',
      },
    },
    admin: {
      title: 'Настройки',
      description: 'Локальные настройки интерфейса администратора',
      notifications: 'Уведомления',
      enableNotifications: 'Включить уведомления',
      enableSoundNotifications: 'Включить звуковые уведомления',
    },

    timezones: {
      utc02: 'Калининградское время',
      utc03: 'Московское время',
      utc04: 'Самарское время',
      utc05: 'Екатеринбургское время',
      utc06: 'Омское время',
      utc07: 'Красноярское время',
      utc08: 'Иркутское время',
      utc09: 'Якутское время',
      utc10: 'Владивостокское время',
      utc11: 'Среднеколымское время',
      utc12: 'Камчатское время',
    },

    navigation: {
      label: 'Вид меню',
      expanding: 'Раскрывающаяся панель',
      drawer: 'Выезжающее меню',
      popover: 'Компактное меню',
      footer: 'Меню у профиля',
    },
  },

  feedback: {
    title: 'Обратная связь',

    tabs: {
      ariaLabel: 'Раздел обратной связи',
      create: 'Новое обращение',
      mine: 'Мои обращения',
    },

    form: {
      fields: {
        equipment: 'Оборудование',
        reason: 'Причина обращения',
        subject: 'Тема',
        message: 'Сообщение',
      },

      equipment: {
        loading: 'Загрузка...',
        unassigned: 'Без привязки к оборудованию',
        empty: 'Список оборудования пустой',
        defaultName: 'Оборудование #{{id}}',
      },

      reasons: {
        malfunction: 'Неисправность оборудования',
        maintenance: 'Техническое обслуживание',
        consultation: 'Консультация',
        other: 'Иное',
      },

      sending: 'Отправка...',
      submit: 'Отправить',
    },

    list: {
      loading: 'Загрузка обращений...',
      empty: 'У вас пока нет обращений',

      meta: {
        level: 'Уровень: {{level}}',
        equipment: 'Оборудование: {{name}}',
      },

      defaults: {
        subject: 'Обращение #{{id}}',
        message: 'Текст обращения отсутствует',
        state: 'Без статуса',
        date: 'Дата не указана',
      },

      states: {
        open: 'Новое',
        assigned: 'Назначено',
        inProgress: 'В работе',
        pendingCustomer: 'Ожидает ответа',
        resolved: 'Решено',
        closed: 'Закрыто',
      },
    },

    errors: {
      userRequired: 'Не удалось определить пользователя',
      listLoad: 'Не удалось загрузить обращения',
      equipmentLoad: 'Не удалось загрузить оборудование',
      subjectRequired: 'Введите тему обращения',
      messageRequired: 'Введите текст обращения',
      create: 'Не удалось отправить обращение',
      request: 'Не удалось выполнить запрос',
    },
  },

  profile: {
    title: 'Профиль пользователя',

    page: {
      breadcrumbs: 'Хлебные крошки',
      admin: 'Админ-панель',
      description: 'Личные данные, контакты и безопасность аккаунта.',
    },

    tabs: {
      ariaLabel: 'Раздел профиля',
      user: 'Пользователь',
      company: 'Организация',
    },
    result: {
      success: 'Сохранено',
      error: 'Ошибка',
      unknown: 'Не удалось выполнить операцию.',
    },
    user: {
      fields: {
        name: 'Имя',
        job: 'Должность',
        email: 'Электронная почта',
        phone: 'Телефон',
      },

      actions: {
        removeAvatar: 'Удалить фото',
        changePassword: 'Изменить пароль',
        hidePassword: 'Скрыть пароль',
      },
      errors: {
        save: 'Не удалось сохранить профиль.',
        avatar: 'Не удалось обработать аватар.',
        avatarFileRequired: 'Файл изображения не выбран.',
        avatarRead: 'Не удалось прочитать изображение.',
        avatarFormat: 'Получен неверный формат изображения.',
        avatarProcess: 'Не удалось обработать изображение.',
        avatarSize: 'Изображение имеет неверный размер.',
        avatarPrepare: 'Не удалось подготовить изображение.',
        adminDataMissing: 'Данные администратора не найдены.',
      },
    },
    company: {
      fields: {
        name: 'Наименование организации',
        fullName: 'Полное наименование',
        inn: 'ИНН',
        kpp: 'КПП',
        ogrn: 'ОГРН',
        email: 'Электронная почта',
        phone: 'Телефон',
        address: 'Адрес для корреспонденции',
        contactName: 'Контактное лицо',
        website: 'URL',
        comment: 'Комментарий',
      },
      errors: {
        load: 'Не удалось загрузить организацию.',
        notFound: 'Профиль организации не найден.',
        nameRequired: 'Введите наименование организации.',
        save: 'Не удалось сохранить организацию.',
        notPersisted: 'Сервер принял запрос, но не сохранил изменения.',
      },
    },
    password: {
      fields: {
        newPassword: 'Новый пароль',
        repeatPassword: 'Повторите пароль',
      },

      actions: {
        show: 'Показать пароль',
        hide: 'Скрыть пароль',
        save: 'Сохранить пароль',
      },

      errors: {
        required: 'Введите новый пароль.',
        mismatch: 'Пароли не совпадают.',
        save: 'Не удалось изменить пароль.',
      },
    },
  },

  adminOrganizations: {
    title: 'Организации',
    total: 'Всего: {{count}}',
    searchPlaceholder: 'Поиск',
    organization: 'Организация',

    columns: {
      inn: 'ИНН',
      email: 'Email',
      phone: 'Телефон',
      contact: 'Контакт',
    },

    states: {
      loadingList: 'Загрузка организаций...',
      empty: 'Организации не найдены',
      loadingDetail: 'Загрузка организации...',
    },

    fields: {
      name: 'Название',
      fullName: 'Полное название',
      inn: 'ИНН',
      kpp: 'КПП',
      ogrn: 'ОГРН',
      email: 'Email',
      phone: 'Телефон',
      address: 'Адрес',
      contactName: 'Контактное лицо',
      website: 'Сайт',
      comment: 'Комментарий',
    },

    errors: {
      action: 'Не удалось выполнить действие.',
      load: 'Не удалось загрузить организации.',
      detailLoad: 'Не удалось загрузить организацию.',
      notFound: 'Организация не найдена.',
      save: 'Не удалось сохранить организацию.',
    },
  },

  adminSecurityLog: {
    title: 'Журнал безопасности',
    description: 'События авторизации, регистрации и восстановления доступа',
    searchPlaceholder: 'Поиск',
    eventTitle: 'Событие #{{id}}',

    types: {
      all: 'Все',
      userAccess: 'Доступ пользователя',
      userSignup: 'Регистрация пользователя',
      passwordRecovery: 'Запрос восстановления пароля',
      resetPassword: 'Пароль восстановлен',
      setPassword: 'Пароль установлен',
    },

    results: {
      all: 'Все',
      100: 'Восстановление выполнено успешно',
      101: 'Код подтверждения отправлен',
      111: 'Неверный код подтверждения',
      121: 'Неверный адрес электронной почты',
      199: 'Неизвестная ошибка',
      200: 'Авторизация выполнена успешно',
      401: 'Учётная запись заблокирована',
      402: 'Неверный тип данных',
      403: 'Неверный API-ключ',
      404: 'Неверный логин или пароль',
      405: 'Неверный UIN оборудования',
      406: 'Главное оборудование не подписано',
      407: 'Главное оборудование не определено',
      408: 'Неверный ID датчика',
      409: 'Узел не подписан',
      413: 'Превышено число попыток',
      420: 'Оборудование уже подписано',
      421: 'Оборудование заблокировано',
      501: 'Превышено число подключений',
      502: 'Неизвестная ошибка',
      600: 'Регистрация выполнена успешно',
      611: 'Неверный формат входных данных',
      699: 'Неизвестная ошибка',
    },

    periods: {
      all: 'За всё время',
      day: 'За сегодня',
      week: 'За неделю',
      month: 'За месяц',
      year: 'За год',
      custom: 'Произвольный период',
    },

    actions: {
      apply: 'Применить',
      reset: 'Сбросить',
      loadMore: 'Загрузить ещё',
    },

    columns: {
      time: 'Время',
      type: 'Тип',
      eventType: 'Тип события',
      login: 'Логин',
      host: 'Хост',
      ipAddress: 'IP-адрес',
      result: 'Результат',
      userId: 'ID пользователя',
    },

    states: {
      empty: 'Записи не найдены',
      loading: 'Загрузка...',
    },

    errors: {
      load: 'Не удалось загрузить журнал безопасности.',
    },
  },

  adminSensors: {
    title: 'Датчики',
    description: 'Список датчиков и их сопряжение с оборудованием',
    searchPlaceholder: 'Поиск по названию, MAC-адресу или производителю',
    sensor: 'Датчик',
    sensorWithId: 'Датчик #{{id}}',

    filters: {
      all: 'Все',
      paired: 'Сопряжены',
      unpaired: 'Не сопряжены',
    },

    tabs: {
      overview: 'Обзор',
      options: 'Настройки',
      parameters: 'Параметры',
      events: 'События',
      paired: 'Сопряжение',
    },

    fields: {
      address: 'MAC-адрес',
      name: 'Название',
      number: '№',
      manufacturer: 'Производитель',
      firmware: 'Версия ПО',
      pairing: 'Сопряжение',
      manufactureDate: 'Дата производства',
      saleDate: 'Дата продажи',
      manufactured: 'Произведён',
      sold: 'Продан',
    },

    status: {
      paired: 'Сопряжён',
      unpaired: 'Не сопряжён',
    },

    actions: {
      addSensor: 'Добавить датчик',
      add: 'Добавить',
      adding: 'Добавление...',
      remove: 'Удалить',
      confirmRemove: 'Удалить датчик #{{id}}?',
    },

    states: {
      listLoading: 'Загрузка датчиков...',
      listEmpty: 'Датчики не найдены',
      detailLoading: 'Загрузка...',
      parametersLoading: 'Загрузка параметров...',
      parametersEmpty: 'Параметры не найдены',
      eventsLoading: 'Загрузка событий...',
      eventsEmpty: 'События не найдены',
      pairedLoading: 'Загрузка сопряжения...',
      pairedEmpty: 'Сопряжение не найдено',
    },

    validation: {
      addressRequired: 'Введите MAC-адрес.',
    },

    errors: {
      action: 'Не удалось выполнить действие.',
      load: 'Не удалось загрузить датчики.',
      detailLoad: 'Не удалось загрузить датчик.',
      check: 'Не удалось проверить датчик.',
      create: 'Не удалось добавить датчик.',
      save: 'Не удалось сохранить датчик.',
      remove: 'Не удалось удалить датчик.',
      parametersLoad: 'Не удалось загрузить параметры.',
      eventsLoad: 'Не удалось загрузить события.',
      pairedLoad: 'Не удалось загрузить сопряжение.',
    },
  },

  adminUsers: {
    title: 'Пользователи',
    total: 'Всего: {{count}}',
    searchPlaceholder: 'Поиск',
    organizationWithId: 'Организация {{id}}',

    filters: {
      allOrganizations: 'Все организации',
      allStatuses: 'Все статусы',
      active: 'Активные',
      blocked: 'Заблокированные',
      status: 'Статус',
    },

    roles: {
      superAdmin: 'Суперадминистратор',
      admin: 'Администратор',
      user: 'Пользователь',
    },

    columns: {
      user: 'Пользователь',
      job: 'Должность',
      email: 'Email',
      phone: 'Телефон',
      role: 'Роль',
    },

    status: {
      blocked: 'Заблокирован',
    },

    states: {
      loading: 'Загрузка пользователей...',
      empty: 'Пользователи не найдены',
    },

    modals: {
      profile: 'Профиль пользователя',
      newUser: 'Новый пользователь',
    },

    fields: {
      fullName: 'ФИО',
      job: 'Должность',
      organization: 'Организация',
      email: 'Email',
      phone: 'Телефон',
      admin: 'Администратор',
      newPassword: 'Новый пароль',
      password: 'Пароль',
      repeatPassword: 'Повторите пароль',
    },

    placeholders: {
      fullName: 'Иванов Иван Иванович',
    },

    options: {
      organizationNotSelected: 'Не выбрана',
      selectOrganization: 'Выберите организацию',
    },

    passwordVisibility: {
      show: 'Показать пароль',
      hide: 'Скрыть пароль',
    },

    actions: {
      add: 'Добавить',
      block: 'Заблокировать',
      unblock: 'Разблокировать',
      changePassword: 'Сменить пароль',
      create: 'Создать',
      creating: 'Создание...',
    },

    validation: {
      userNotFound: 'Пользователь не найден.',
      nameRequired: 'Введите ФИО пользователя.',
      phoneInvalid: 'Введите корректный номер телефона.',
      organizationRequired: 'Выберите организацию.',
      emailInvalid: 'Введите корректный адрес электронной почты.',
      newPasswordRequired: 'Введите новый пароль.',
      passwordRequired: 'Введите пароль.',
      passwordMismatch: 'Пароли не совпадают.',
    },

    errors: {
      action: 'Не удалось выполнить действие.',
      load: 'Не удалось загрузить пользователей.',
      save: 'Не удалось сохранить пользователя.',
      saveNotPersisted: 'Сервер не сохранил изменения.',
      password: 'Не удалось изменить пароль.',
      passwordNotChanged: 'Пароль не был изменён.',
      status: 'Не удалось изменить статус пользователя.',
      statusNotChanged: 'Сервер не изменил статус пользователя.',
      create: 'Не удалось создать пользователя.',
      createNotPersisted: 'Сервер не создал пользователя.',
    },
  },

  adminEquipment: {
    title: 'Оборудование',
    total: 'Всего: {{count}}',
    searchPlaceholder: 'Поиск',

    filters: {
      allActivationStates: 'Все',
      activated: 'Активировано',
      notActivated: 'Не активировано',
      allModels: 'Все модели',
    },

    columns: {
      status: 'Статус',
      serialNumber: 'Серийный номер',
      date: 'Дата',
      model: 'Модель',
      type: 'Тип',
      name: 'Название',
      errors: 'Ошибки',
      actions: 'Действия',
    },

    status: {
      blocked: 'Заблокировано',
      activated: 'Активировано',
      notActivated: 'Не активировано',
    },

    actions: {
      add: 'Добавить',
      refresh: 'Обновить',
      back: 'Назад к оборудованию',
      block: 'Блокировать',
      unblock: 'Разблокировать',
      remove: 'Удалить',
      confirmRemove: 'Удалить оборудование «{{name}}»?',
      create: 'Создать',
      creating: 'Создание...',
      generateUin: 'Сгенерировать',
    },

    states: {
      listLoading: 'Загрузка оборудования...',
      listEmpty: 'Оборудование не найдено',
      detailLoading: 'Загрузка...',
    },

    modals: {
      add: 'Добавить оборудование',
      equipment: 'Оборудование',
    },

    tabs: {
      overview: 'Обзор',
      options: 'Настройки',
      certificates: 'Сертификаты',
      events: 'События',
      permissions: 'Разрешения',
      pairing: 'Сопряжение',
    },

    fields: {
      serialNumber: 'Серийный номер',
      model: 'Модель',
      modelType: 'Тип модели',
      manufactureDate: 'Дата производства',
      saleDate: 'Дата продажи',
      portable: 'Переносное',
      organization: 'Организация',
      name: 'Название',
      location: 'Локация',
      description: 'Описание',
      documentation: 'Документация',
    },

    fallbacks: {
      sensor: 'Датчик {{id}}',
      user: 'Пользователь {{id}}',
      model: 'Модель {{id}}',
    },

    options: {
      selectModel: 'Выберите модель',
    },

    certificates: {
      columns: {
        date: 'Дата',
        validity: 'Срок действия',
        type: 'Тип',
        state: 'Состояние',
      },

      states: {
        loading: 'Загрузка сертификатов...',
        empty: 'Сертификаты не найдены',
      },
    },

    events: {
      levels: {
        all: 'Все уровни',
        info: 'Информация',
        warning: 'Предупреждение',
        error: 'Ошибка',
      },

      types: {
        all: 'Все типы',
        launch: 'Запуск',
        start: 'Работа',
        stop: 'Стоп',
        error: 'Ошибка',
        connectionLost: 'Связь утеряна',
        connectionEstablished: 'Связь установлена',
        optionsChanged: 'Настройки изменены',
      },

      actions: {
        apply: 'Применить',
        reset: 'Сбросить',
      },

      columns: {
        time: 'Время',
        level: 'Уровень',
        type: 'Тип',
        message: 'Сообщение',
      },

      states: {
        loading: 'Загрузка событий...',
        empty: 'События не найдены',
      },
    },

    permissions: {
      allUsers: 'Для всех',
      addUsers: 'Добавить сотрудников',

      actions: {
        remove: 'Убрать',
      },

      states: {
        usersLoading: 'Загрузка...',
        loading: 'Загрузка разрешений...',
        empty: 'Разрешения не назначены',
      },

      picker: {
        title: 'Добавить сотрудников',
        searchPlaceholder: 'Поиск по ФИО, почте или телефону',
        loading: 'Загрузка сотрудников...',
        empty: 'Сотрудники не найдены',
      },
    },

    pairing: {
      addSensors: 'Добавить датчики',

      columns: {
        id: 'ID',
        macAddress: 'MAC-адрес',
        name: 'Название',
        manufacturer: 'Производитель',
        firmware: 'ПО',
      },

      actions: {
        remove: 'Убрать',
      },

      states: {
        sensorsLoading: 'Загрузка...',
        loading: 'Загрузка сопряжённых датчиков...',
        empty: 'Сопряжённые датчики не найдены',
      },

      picker: {
        title: 'Добавить датчики',
        searchPlaceholder:
          'Поиск по названию, MAC, производителю или версии ПО',
        loading: 'Загрузка датчиков...',
        empty: 'Доступные датчики не найдены',
      },
    },

    picker: {
      selected: 'Выбрано: {{count}}',
      adding: 'Добавление...',
    },

    errors: {
      action: 'Не удалось выполнить действие.',
      load: 'Не удалось загрузить оборудование.',
      modelsLoad: 'Не удалось загрузить модели.',
      detailLoad: 'Не удалось загрузить данные оборудования.',
      eventsLoad: 'Не удалось загрузить события.',
      certificatesLoad: 'Не удалось загрузить сертификаты.',
      permissionsLoad: 'Не удалось загрузить разрешения.',
      permissionRemove: 'Не удалось убрать разрешение.',
      pairingLoad: 'Не удалось загрузить сопряжённые датчики.',
      sensorsLoad: 'Не удалось загрузить датчики.',
      pairingRemove: 'Не удалось убрать сопряжение.',
      check: 'Не удалось проверить оборудование.',
      create: 'Не удалось создать оборудование.',
      optionsSave: 'Не удалось сохранить настройки оборудования.',
      statusChange: 'Не удалось изменить статус оборудования.',
      remove: 'Не удалось удалить оборудование.',
      permissionsAdd: 'Не удалось добавить разрешения.',
      pairingSave: 'Не удалось изменить сопряжение.',
    },

    validation: {
      organizationNotFound: 'Организация не найдена.',
      equipmentOrganizationNotFound: 'Организация оборудования не найдена.',
      serialNumberRequired: 'Сгенерируйте UIN.',
      modelRequired: 'Выберите модель.',
      manufactureDateRequired: 'Укажите дату производства.',
    },
  },

  accessRules: {
    createForm: {
      add: 'Создать правило',
      title: 'Новое правило доступа',
      hint: 'Выберите действие или группу и получателя правила. Организация определяется текущей сессией.',
      choose: 'Выберите из списка',
      created:
        'Создано правило № {{id}}. Если его не видно в таблице, проверьте текущие фильтры.',
      unverified:
        'Сервер вернул ID правила № {{id}}, но подтвердить его содержимое не удалось. Закройте окно и обновите список. Повторно сохранять эту форму не нужно.',
      unconfirmed:
        'Результат создания неизвестен. Закройте окно, сбросьте фильтры, обновите полный список и проверьте его перед новым созданием.',
      reviewed:
        'Полный список обновлён. Проверьте, появилось ли правило, прежде чем создавать его заново.',
      invalid:
        'Выберите действие или группу, роль или пользователя, уровень и целый приоритет от 0 до 255.',
      duplicate: 'Такое правило уже существует. Проверьте таблицу правил.',
      denied: 'Нет права на создание правил.',
      optionsError:
        'Не удалось загрузить выбранные справочники. Закройте окно и обновите список.',
      ambiguousRole:
        'Выбранная роль изменилась или её имя неоднозначно. Обновите список. Для одинаковых имён ролей нужно уточнить выбор роли у бэкенда.',
      targetChanged:
        'Выбранное действие или группа изменились либо удалены. Обновите список и выберите заново.',
      failed: 'Не удалось создать правило.',
      permissionError:
        'Не удалось проверить право создания правил. Нажмите «Обновить список».',
    },
    manage: {
      actions: 'Действия',
      edit: 'Редактировать',
      remove: 'Удалить правило',
      editHint:
        'Можно изменить уровень и приоритет. Действие, получатель и организация остаются прежними.',
      confirmRemove:
        'Удалить правило № {{id}}? Это может изменить доступ роли или пользователя.',
      saved:
        'Изменение правила подтверждено. Список обновляется с сохранением фильтров.',
      removed: 'Удаление правила подтверждено. Список обновляется.',
      conflict:
        'Правило уже изменилось или удалено. Список обновляется. Откройте нужное правило заново.',
      notApplied:
        'Изменение не подтверждено. Список обновляется по данным сервера.',
      unconfirmed:
        'Не удалось проверить результат операции. Закройте окно и нажмите «Обновить список» перед дальнейшими изменениями.',
      reloaded: 'Список обновлён. Откройте нужное правило заново.',
      denied: 'Недостаточно прав для этой операции.',
      invalid: 'Выберите уровень и укажите целый приоритет от 0 до 255.',
      failed: 'Не удалось выполнить операцию с правилом.',
      permissionError:
        'Не удалось проверить права изменения или удаления. Нажмите «Обновить список».',
    },
    title: 'Правила доступа',
    hint: 'Правила организации текущей сессии. Фильтр по пользователю показывает только персональные правила, без правил его ролей.',
    feature: 'Действие',
    role: 'Роль',
    user: 'Пользователь',
    level: 'Уровень',
    priority: 'Приоритет',
    target: 'Действие / группа',
    subject: 'Роль / пользователь',
    unit: 'Организация',
    unitValue: 'Организация № {{id}}',
    systemRole: 'Системная роль',
    all: 'Все',
    allow: 'Разрешить',
    deny: 'Запретить',
    entityFallback: '№ {{id}}',
    count: 'Найдено правил: {{count}}',
    empty: 'Правила по выбранным условиям не найдены.',
    denied: 'Недостаточно прав для просмотра правил доступа.',
    loadError:
      'Не удалось загрузить правила доступа. Попробуйте обновить список.',
    directoriesLoading:
      'Загружаются названия действий, групп, ролей и пользователей…',
    directoryError:
      'Часть справочников недоступна. Для записей без названий показаны идентификаторы.',
    types: {
      feature: 'Действие',
      group: 'Группа действий',
      role: 'Роль',
      user: 'Пользователь',
    },
  },

  accessPlayground: {
    title: 'Проверка прав',
    hint: 'Проверка в организации текущей сессии. Решение вычисляет сервер с учётом ролей, персональных правил и приоритетов.',
    mode: 'Чьи права проверить',
    self: 'Свои права',
    other: 'Выбранного пользователя',
    check: 'Проверить',
    reloadPermission: 'Обновить право на проверку',
    allowed: 'Разрешено',
    denied: 'Запрещено',
    permissionError:
      'Не удалось проверить доступ к инструменту. Обновите право на проверку.',
    noPermission: 'Нет права на выбранный вид проверки.',
    optionsError:
      'Не удалось загрузить нужные справочники. Нажмите «Обновить список» над таблицей.',
    requestDenied:
      'Сервер запретил выполнение самой проверки. Это не результат проверки выбранного действия.',
    requestError: 'Не удалось выполнить проверку. Попробуйте ещё раз.',
    reasons: {
      allow: 'Сработало разрешающее правило',
      deny: 'Сработало запрещающее правило',
      default: 'Решение по умолчанию',
    },
    sources: {
      role: 'Роль',
      user: 'Персональное правило пользователя',
    },
    fields: {
      reason: 'Причина',
      priority: 'Приоритет',
      ruleId: 'ID сработавшего правила',
      source: 'Источник',
      subject: 'Роль или ID пользователя',
    },
  },

  accessFeatureGroupEdit: {
    button: 'Состав группы',
    title: 'Состав группы действий',
    hint: 'Отметьте действия, которые должны входить в группу. Снятие отметки убирает только связь с группой. «Загрузить заново» сбрасывает несохранённый выбор.',
    addDenied: 'Нет права добавлять действия в группу.',
    removeDenied: 'Нет права убирать действия из группы.',
    optionsError:
      'Не удалось загрузить все действия или проверить права. Часть выбора может быть недоступна.',
    changes: 'Добавить: {{add}}. Убрать: {{remove}}.',
    saved: 'Состав группы сохранён.',
    partial:
      'Изменения применены частично. Проверьте оставшийся выбор и нажмите «Сохранить» для повторной попытки.',
    unconfirmed:
      'Не удалось проверить результат сохранения. Нажмите «Загрузить заново», чтобы получить актуальный состав перед дальнейшими изменениями.',
    denied: 'Сервер запретил операцию. Проверьте права.',
    failed: 'Не удалось выполнить операцию с составом группы.',
    reload: 'Загрузить заново',
  },

  accessFeatureGroupForm: {
    create: 'Создать группу',
    title: 'Создание группы действий',
    hint: 'Машинное имя должно быть уникальным. После создания изменить его нельзя.',
    actions: 'Действия группы',
    actionsHint:
      'Выберите действия из полного справочника. Можно создать пустую группу.',
    clear: 'Снять выбор действий',
    selected: 'Выбрано действий: {{count}}',
    permissionError: 'Не удалось проверить право создания групп.',
    created: 'Группа создана. Списки обновляются с сохранением фильтров.',
    invalid: 'Проверьте данные формы.',
    rejected: 'Сервер не создал группу. Возможно, машинное имя уже занято.',
    denied: 'Нет права создания групп.',
    exists: 'Группа с таким машинным именем уже существует.',
    unconfirmed:
      'Не удалось подтвердить создание группы. Закройте окно, обновите список и проверьте наличие группы перед новой попыткой.',
    failed: 'Не удалось создать группу.',
    addDenied: 'Нет права добавления действий. Можно создать пустую группу.',
    optionsError:
      'Справочник действий недоступен. Можно создать пустую группу или снять выбор действий.',
    nameRequired: 'Укажите машинное имя группы.',
    nameLength: 'Машинное имя не должно превышать 255 символов.',
    fullNameLength: 'Название не должно превышать 255 символов.',
    result:
      'Группа создана, ID: {{id}}. Подтверждено действий: {{confirmed}} из {{total}}.',
    assigning: 'Добавляем выбранные действия…',
    partial:
      'Группа уже создана. Часть связей не подтверждена. Повторная попытка добавит только оставшиеся действия.',
    retry: 'Повторить добавление действий',
    resume: 'Открыть результат создания группы',
  },

  accessFeatureEdit: {
    edit: 'Редактировать',
    actions: 'Действия',
    open: 'Редактировать действие «{{name}}»',
    title: 'Редактирование действия',
    nameHint:
      'Машинное имя изменить нельзя. Можно изменить название и описание.',
    saved: 'Изменения сохранены. Список обновляется с сохранением фильтров.',
    conflict:
      'Действие уже изменилось на сервере. Список обновляется; откройте форму заново после загрузки.',
    notApplied:
      'Изменения не подтверждены. Загружаем фактические данные сервера.',
    unconfirmed:
      'Не удалось подтвердить результат сохранения. Закройте окно и обновите список перед повторной попыткой.',
    denied: 'Недостаточно прав для редактирования действия.',
    notFound: 'Действие больше не найдено на сервере.',
    failed: 'Не удалось изменить действие.',
    permissionError: 'Не удалось проверить право редактирования действий.',
  },

  accessFeatureForm: {
    groups: {
      title: 'Группы действий',
      hint: 'Можно выбрать несколько групп или создать действие без группы.',
      search: 'Поиск групп',
      clear: 'Снять выбор групп',
      selected: 'Выбрано групп: {{count}}',
      empty: 'Подходящие группы не найдены.',
      loadError:
        'Не удалось загрузить группы или проверить право назначения. Можно создать действие без группы.',
      denied:
        'Нет права назначения в группы. Действие можно создать без группы.',
      unavailable:
        'Выбранные группы недоступны. Обновите список групп или снимите выбор.',
      result:
        'Действие создано, ID: {{id}}. Подтверждено назначений: {{confirmed}} из {{total}}.',
      assigning: 'Назначаем действие в выбранные группы…',
      partial:
        'Часть назначений не подтверждена. Действие уже создано. Повторная попытка выполнит только назначение в оставшиеся группы.',
      retry: 'Повторить назначение',
      resume: 'Открыть результат назначения',
    },
    create: 'Создать действие',
    title: 'Создание действия',
    nameHint:
      'Машинное имя должно быть уникальным. После создания изменить его нельзя.',
    created: 'Действие создано. Список обновляется с сохранением фильтров.',
    permissionError: 'Не удалось проверить право создания действия.',
    invalid: 'Сервер отклонил данные формы. Проверьте заполненные поля.',
    rejected: 'Сервер не создал действие. Возможно, машинное имя уже занято.',
    denied: 'Недостаточно прав для создания действия.',
    exists: 'Действие с таким машинным именем уже существует.',
    unconfirmed:
      'Не удалось подтвердить создание. Закройте окно, обновите список и проверьте наличие действия перед новой попыткой.',
    failed: 'Не удалось создать действие.',
    validation: {
      nameRequired: 'Укажите машинное имя.',
      nameLength: 'Машинное имя не должно превышать 255 символов.',
      fullNameLength: 'Название не должно превышать 255 символов.',
    },
  },

  accessFeatureSelect: {
    loading: 'Загружается состав групп. Пока доступен общий список действий.',
    fallback:
      'Не удалось загрузить группы. Доступен общий список действий. Для повторной попытки закройте и снова откройте форму.',
  },

  accessFeatures: {
    grouping: {
      toggle: 'Группировать по группам',
      ungrouped: 'Без группы',
      count: 'Действий: {{count}}',
      hint: 'Одно действие может входить в несколько групп. Общий счётчик учитывает уникальные действия.',
      loadError:
        'Не удалось загрузить состав всех групп. Нажмите «Обновить список» или отключите группировку.',
    },
    group: 'Группа действий',
    allGroups: 'Все группы',
    reset: 'Сбросить',
    groupsLoadError:
      'Не удалось загрузить группы действий. Нажмите «Обновить список», чтобы повторить загрузку.',
    groupUnavailable: 'Выбранная группа недоступна. Сбросьте фильтры.',
    title: 'Действия системы',
    search: 'Поиск по названию или машинному имени',
    find: 'Найти',
    refresh: 'Обновить список',
    empty: 'Действия не найдены',
    count: 'Найдено: {{count}}',
    name: 'Машинное имя',
    fullName: 'Название',
    description: 'Описание',
    errors: {
      denied: 'Недостаточно прав для просмотра действий системы',
      load: 'Не удалось загрузить действия системы',
    },
  },

  accessUserRoles: {
    title: 'Роли доступа',
    choose: 'Выбрать роли',
    selected: 'Выбрано: {{count}}',
    none: 'Роли не назначены',
    empty: 'Доступных ролей нет',
    apply: 'Применить роли',
    refresh: 'Обновить роли',
    saved: 'Роли сохранены',
    self: 'Свои роли доступны только для просмотра.',
    scope:
      'Изменение ролей доступно для пользователей организации текущей сессии.',
    readOnly: 'Нет прав для изменения назначений.',
    saveOrganization: 'Сначала сохраните изменение организации пользователя.',
    chooseOrganization: 'Сначала выберите организацию.',
    onCreate: 'Выбранные роли будут назначены новому пользователю.',
    createdWithRoleError:
      'Пользователь создан, но не все выбранные роли удалось назначить. Проверьте назначения в открытой карточке пользователя.',
    createdWithoutId:
      'Сервер не вернул ID нового пользователя. Проверьте список пользователей перед повторной попыткой.',

    errors: {
      load: 'Не удалось загрузить роли.',
      denied: 'Недостаточно прав для работы с ролями.',
      invalidUser: 'Некорректный идентификатор пользователя.',
      partial:
        'Не удалось применить все изменения. Показаны фактические роли с сервера.',
      refreshRequired:
        'Не удалось подтвердить результат сохранения. Нажмите «Обновить роли».',
    },
  },

  accessRoleRules: {
    title: 'Правила роли',
    refresh: 'Обновить правила',
    hint: 'Правила этой роли в организации текущей сессии. Итоговый доступ пользователя зависит также от других его ролей и персональных правил.',
    empty: 'Для этой роли в текущей организации правила не заданы.',
    action: 'Действие / группа действий',
    level: 'Правило',
    priority: 'Приоритет',
    allow: 'Разрешить',
    deny: 'Запретить',
    group: 'Группа действий № {{id}}',
    unknownAction: 'Действие № {{id}}',
    denied: 'Недостаточно прав для загрузки правил или справочника действий.',
    loadError: 'Не удалось загрузить правила роли.',
    manage: {
      actions: 'Действия',
      edit: 'Редактировать',
      remove: 'Удалить правило',
      confirmRemove:
        'Удалить правило № {{id}}? Это может изменить доступ пользователей с этой ролью.',
      saved: 'Изменения правила подтверждены сервером.',
      removed: 'Удаление правила подтверждено сервером.',
      conflict:
        'Правило уже изменилось или удалено. Показаны актуальные данные. Откройте редактирование заново.',
      notApplied:
        'Изменения не подтверждены. Показаны фактические правила с сервера.',
      unconfirmed:
        'Не удалось проверить результат. Закройте окно и нажмите «Обновить правила» перед повторной попыткой.',
      denied: 'Недостаточно прав для этой операции.',
      failed: 'Не удалось выполнить операцию с правилом.',
      permissionError:
        'Не удалось проверить права редактирования или удаления. Обновите правила.',
    },
    createForm: {
      add: 'Добавить правило',
      choose: 'Выберите действие',
      denied: 'Нет права на создание правил.',
      permissionError:
        'Не удалось проверить право создания правил. Обновите вкладку настроек.',
      saveError: 'Не удалось создать правило.',
      ambiguousRole:
        'Имя роли неоднозначно или роль изменилась. API создаёт правило по имени, а не ID. Уточните у бэкенда выбор роли.',
      unconfirmed:
        'Результат создания не подтверждён. Нажмите «Обновить правила» и проверьте таблицу перед повторным добавлением.',
    },
  },

  accessRoleSetup: {
    title: 'Разрешения роли',
    hint: 'Выберите прямые правила для действий. «Не задавать» не создаёт правило. Приоритет новых правил — 0; его можно изменить в настройках роли.',
    search: 'Поиск действия',
    selected: 'Выбрано правил: {{count}}',
    none: 'Не задавать',
    clear: 'Очистить выбор',
    empty: 'Действия не найдены.',
    denied: 'Нет права создания правил. Роль можно создать без разрешений.',
    loadError:
      'Не удалось загрузить действия или проверить право создания правил. Можно повторить загрузку или создать роль без правил.',
    reload: 'Повторить загрузку',
    partial:
      'Роль создана. Подтверждено правил: {{count}} из {{total}}. Проверьте остальные в настройках роли.',
    unverified:
      'Роль создана, но проверить сохранённые правила не удалось. Откройте роль и перейдите во вкладку «Настройка».',
    open: 'Открыть роль',
    ambiguous:
      'Для роли с разрешениями нужно уникальное имя среди доступных ролей: API создаёт правила по имени, а не ID.',
    unconfirmed:
      'Сервер не подтвердил создание роли. Закройте форму и проверьте список перед повторной попыткой.',
    unavailable:
      'Выбранные действия или право создания правил недоступны. Повторите загрузку разрешений.',
  },

  accessRoleUsers: {
    title: 'Пользователи роли',
    refresh: 'Обновить список',
    search: 'Поиск пользователей',
    searchPlaceholder: 'Имя, email или ID',
    name: 'Имя',
    email: 'Email',
    count: 'Показано: {{shown}} из {{total}}',
    empty: 'Эта роль пока никому не назначена.',
    notFound: 'По вашему запросу пользователи не найдены.',
    denied: 'Недостаточно прав для просмотра пользователей роли.',
    loadError:
      'Не удалось загрузить пользователей роли. Попробуйте обновить список.',
    directoryError:
      'Не удалось загрузить имена пользователей. Показаны идентификаторы назначений. Попробуйте обновить список.',
    fallbackName: 'Пользователь #{{id}}',
    detailsUnavailable: 'Данные пользователя недоступны в справочнике.',
  },

  accessRoleRemove: {
    remove: 'Удалить роль',
    removing: 'Удаление…',
    title: 'Удаление роли',
    confirm: 'Удалить роль «{{name}}»?',
    consequences:
      'Будут удалены все правила этой роли и связи с группами. Роль будет снята со всех пользователей. Сами пользователи останутся.',
    denied: 'Недостаточно прав для удаления роли.',
    failed: 'Не удалось удалить роль.',
    notRemoved: 'Роль осталась на сервере. Удаление не подтверждено.',
    conflict:
      'Данные роли изменились. Показана актуальная информация. Проверьте её и откройте подтверждение заново.',
    unconfirmed:
      'Не удалось подтвердить удаление. Закройте окно и обновите карточку перед повторной попыткой.',
    permissionError:
      'Не удалось проверить право удаления. Обновите карточку роли.',
  },

  accessRoleEdit: {
    edit: 'Редактировать',
    title: 'Редактирование роли',
    saved: 'Изменения роли подтверждены сервером.',
    conflict:
      'Роль уже изменилась. Показаны актуальные данные. Откройте редактирование заново.',
    notApplied: 'Изменения не подтверждены. Показаны фактические данные роли.',
    denied: 'Недостаточно прав для редактирования роли.',
    failed: 'Не удалось изменить роль.',
    unconfirmed:
      'Не удалось проверить результат. Закройте окно и обновите карточку перед повторной попыткой.',
    permissionError:
      'Не удалось проверить право редактирования. Обновите карточку роли.',
  },

  accessRoles: {
    grouping: {
      system: 'Системные роли',
      count: 'Ролей: {{count}}',
    },
    tabs: {
      label: 'Разделы управления ролями',
      roles: 'Список ролей',
    },
    breadcrumbs: 'Хлебные крошки',
    pageTitle: 'Роль',
    title: 'Роли',
    search: 'Поиск по названию',
    find: 'Найти',
    refresh: 'Обновить список',
    empty: 'Роли не найдены',
    name: 'Название',
    description: 'Описание',
    scope: 'Область действия',
    system: 'Системная роль',
    tenant: 'Организация № {{unit}}',
    create: 'Создать роль',
    form: {
      createTitle: 'Новая роль',
      validation: {
        nameRequired: 'Введите название роли',
        nameTooLong: 'Название не должно превышать 255 символов',
      },
      errors: {
        denied: 'Недостаточно прав для создания роли',
        save: 'Не удалось создать роль',
      },
    },
    details: {
      title: 'Роль «{{name}}»',
      open: 'Открыть роль «{{name}}»',
      back: '← К списку ролей',
      refresh: 'Обновить',
      tabsLabel: 'Разделы роли',
      information: 'Информация',
      settings: 'Настройка',

      preview: {
        title: 'Разрешения для схем',
        hint: 'Демонстрация интерфейса. Переключатели не отражают текущие права роли, не меняют доступ и не сохраняются после выхода со страницы.',
        view: 'Просмотр списка схем',
        create: 'Создание схем',
        update: 'Редактирование схем',
        remove: 'Удаление схем',
      },

      errors: {
        invalidId: 'Некорректный идентификатор роли',
        notFound: 'Роль не найдена',
        load: 'Не удалось загрузить роль',
      },
    },
  },
}
