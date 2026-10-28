import rolesImage from './img/release-26.10.28/roles.jpg'
import roleRulesImage from './img/release-26.10.28/role-rules.jpg'
import userRolesImage from './img/release-26.10.28/user-roles.jpg'
import equipmentImage from './img/release-26.10.28/equipment.jpg'
import archiveImage from './img/release-26.10.28/archive.jpg'

export const APP_RELEASE = Object.freeze({
  id: '26.10.28',
  version: 'v26.10.28',

  changes: [
    {
      title: {
        ru: 'Добавлено управление ролями и правами доступа',
        en: 'Added role and access permission management',
      },
      details: [
        {
          text: {
            ru: 'В панели администратора появился раздел «Роли» с поиском, созданием, редактированием и удалением ролей.',
            en: 'The admin panel now includes a Roles section with search and tools for creating, editing and deleting roles.',
          },
          image: rolesImage,
          imageAlt: {
            ru: 'Список ролей в панели администратора',
            en: 'Role list in the admin panel',
          },
        },
        {
          text: {
            ru: 'Добавлены управление действиями системы и их группами, настройка правил разрешения и запрета, а также просмотр пользователей роли.',
            en: 'Added system action and action group management, allow and deny rules, and a list of users assigned to each role.',
          },
          image: roleRulesImage,
          imageAlt: {
            ru: 'Настройка правил роли',
            en: 'Role rule settings',
          },
        },
      ],
    },
    {
      title: {
        ru: 'Добавлено назначение ролей пользователям',
        en: 'Added user role assignment',
      },
      details: [
        {
          text: {
            ru: 'Роли можно выбирать при создании пользователя и изменять в его карточке с учётом доступных прав и организации.',
            en: 'Roles can be selected when creating a user and updated in the user profile, subject to permissions and organization context.',
          },
          image: userRolesImage,
          imageAlt: {
            ru: 'Выбор ролей пользователя',
            en: 'User role selection',
          },
        },
      ],
    },
    {
      title: {
        ru: 'Обновлены страницы оборудования и датчиков',
        en: 'Updated equipment and sensor pages',
      },
      details: [
        {
          text: {
            ru: 'Обновлены список и карточка оборудования с разделами информации, настроек, сертификатов, событий, прав доступа и привязанных датчиков.',
            en: 'Updated the equipment list and detail page, including information, settings, certificates, events, access permissions and linked sensors.',
          },
          image: equipmentImage,
          imageAlt: {
            ru: 'Обновлённая карточка оборудования',
            en: 'Updated equipment detail page',
          },
        },
        {
          text: {
            ru: 'Карточка датчика открывается на отдельной странице с информацией, настройками, параметрами, событиями и связанным оборудованием.',
            en: 'Sensor details now open on a separate page with information, settings, parameters, events and linked equipment.',
          },
        },
      ],
    },
    {
      title: {
        ru: 'Обновлены фильтры и графики архива',
        en: 'Updated archive filters and charts',
      },
      details: [
        {
          text: {
            ru: 'Обновлён выбор начала и конца периода. На графике появились отдельная панель масштабирования, перемещение, сброс масштаба и легенда с управлением видимостью рядов.',
            en: 'Updated start and end date selection. Charts now include zoom, pan and reset controls, plus a legend with series visibility controls.',
          },
          image: archiveImage,
          imageAlt: {
            ru: 'График архива с фильтрами и панелью управления',
            en: 'Archive chart with filters and controls',
          },
        },
      ],
    },
    {
      title: {
        ru: 'Добавлен учёт прав доступа при работе со схемами',
        en: 'Added permission checks for scheme operations',
      },
      details: [
        {
          text: {
            ru: 'Доступность создания, редактирования и удаления схем теперь учитывает права текущего пользователя, в том числе при использовании горячих клавиш.',
            en: 'Scheme creation, editing and deletion now respect the current user’s permissions, including keyboard shortcuts.',
          },
        },
      ],
    },
    {
      title: {
        ru: 'Обновлены профиль администратора и настройки приложения',
        en: 'Updated the admin profile and application settings',
      },
      details: [
        {
          text: {
            ru: 'Профиль администратора отображается как отдельная страница. Из интерфейса настроек убраны переключатели уведомлений и часть общих переключателей.',
            en: 'The admin profile is displayed as a dedicated page. Notification switches and some general switches have been removed from the settings interface.',
          },
        },
      ],
    },
  ],
})
