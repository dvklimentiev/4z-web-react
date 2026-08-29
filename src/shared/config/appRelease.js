import addMalfunctionImage from './img/addManuf.jpg'
import calendarImage from './img/calendar.jpg'
import malfunctionDetailImage from './img/ManufDet.jpg'
import malfunctionListImage from './img/ManufList.jpg'
import malfunctionWidgetImage from './img/Widgets.jpg'

export const APP_RELEASE = Object.freeze({
  id: '26.09.01',
  version: 'v26.09.01',

  changes: [
    {
      title: {
        ru: 'Добавлен учёт неисправностей оборудования',
        en: 'Added equipment malfunction tracking',
      },

      details: [
        {
          text: {
            ru: 'В карточке датчика появился раздел «Неисправности».',
            en: 'A Malfunctions section has been added to the sensor details.',
          },

          image: malfunctionListImage,

          imageAlt: {
            ru: 'Список неисправностей оборудования',
            en: 'Equipment malfunction list',
          },
        },

        {
          text: {
            ru: 'Добавлена регистрация неисправностей с указанием типа, описания, уровня важности, даты и состояния.',
            en: 'Malfunctions can now be registered with a type, description, importance level, date, and status.',
          },

          image: addMalfunctionImage,

          imageAlt: {
            ru: 'Форма добавления неисправности',
            en: 'Malfunction creation form',
          },
        },

        {
          text: {
            ru: 'Поддерживается изменение состояния неисправности: «Обнаружена», «В работе», «Устранена» и «Закрыта».',
            en: 'Malfunction statuses can be changed between Detected, In progress, Resolved, and Closed.',
          },

          image: malfunctionDetailImage,

          imageAlt: {
            ru: 'Подробная информация о неисправности',
            en: 'Malfunction details',
          },
        },

        {
          text: {
            ru: 'Добавлена фильтрация неисправностей по периоду, уровню важности и состоянию.',
            en: 'Malfunctions can be filtered by period, importance level, and status.',
          },
        },
      ],
    },

    {
      title: {
        ru: 'Добавлено управление типами неисправностей',
        en: 'Added malfunction type management',
      },

      details: [
        {
          text: {
            ru: 'Администраторам доступно создание, редактирование и удаление типов неисправностей.',
            en: 'Administrators can create, edit, and delete malfunction types.',
          },
        },

        {
          text: {
            ru: 'Для каждого типа можно указать название, описание и уровень важности.',
            en: 'A name, description, and importance level can be specified for each type.',
          },
        },
      ],
    },

    {
      title: {
        ru: 'Добавлен виджет «Неисправности»',
        en: 'Added the Malfunctions widget',
      },

      details: [
        {
          text: {
            ru: 'На главную страницу добавлен виджет со списком неисправностей.',
            en: 'A widget with a list of malfunctions has been added to the home page.',
          },

          image: malfunctionWidgetImage,

          imageAlt: {
            ru: 'Добавление виджета «Неисправности»',
            en: 'Adding the Malfunctions widget',
          },
        },

        {
          text: {
            ru: 'В виджете отображаются название, описание, уровень важности, состояние и дата обнаружения неисправности.',
            en: 'The widget displays the malfunction name, description, importance level, status, and detection date.',
          },
        },

        {
          text: {
            ru: 'Из виджета можно перейти к выбранной неисправности в карточке оборудования.',
            en: 'A selected malfunction can be opened directly from the widget in the equipment details.',
          },
        },
      ],
    },

    {
      title: {
        ru: 'Добавлена поддержка русского и английского языков',
        en: 'Added Russian and English language support',
      },

      details: [
        {
          text: {
            ru: 'В настройках приложения можно выбрать русский, английский или системный язык.',
            en: 'Russian, English, or the system language can be selected in the application settings.',
          },
        },

        {
          text: {
            ru: 'Форматы дат, времени и чисел автоматически изменяются в соответствии с выбранным языком.',
            en: 'Date, time, and number formats are automatically adjusted to the selected language.',
          },
        },
      ],
    },

    {
      title: {
        ru: 'Улучшена работа с архивом',
        en: 'Improved archive functionality',
      },

      details: [
        {
          text: {
            ru: 'Обновлён выбор периода и времени при просмотре архивных данных.',
            en: 'Period and time selection for viewing archived data has been updated.',
          },

          image: calendarImage,

          imageAlt: {
            ru: 'Обновлённый календарь выбора периода',
            en: 'Updated period selection calendar',
          },
        },

        {
          text: {
            ru: 'Улучшена настройка PDF-отчётов: можно указать заголовок, имя файла, период и состав отображаемых параметров.',
            en: 'PDF report settings have been improved with options for the title, file name, period, and displayed parameters.',
          },
        },
      ],
    },

    {
      title: {
        ru: 'Исправлены ошибки',
        en: 'Fixed issues',
      },

      details: [
        {
          text: {
            ru: 'Исправлены обнаруженные ошибки, улучшена обработка сообщений об ошибках и повышена стабильность работы приложения.',
            en: 'Known issues were fixed, error handling was improved, and application stability was increased.',
          },
        },
      ],
    },
  ],
})
