import widgetsImage from './img/widget.gif'
import widgetsListImage from './img/image.png'

export const APP_RELEASE = Object.freeze({
  id: '26.08.01',
  version: 'v26.08.01',

  changes: [
    {
      title: {
        ru: 'Добавлена главная страница с виджетами',
        en: 'Added a widget-based home page',
      },

      details: [
        {
          text: {
            ru: 'На главной странице появился настраиваемый рабочий стол с виджетами.',
            en: 'The home page now includes a customizable workspace with widgets.',
          },

          image: widgetsImage,

          imageAlt: {
            ru: 'Демонстрация рабочего стола с виджетами',
            en: 'Widget workspace demonstration',
          },
        },

        {
          text: {
            ru: 'Виджеты можно добавлять, перемещать, изменять их размер и настраивать.',
            en: 'Widgets can be added, moved, resized, and configured.',
          },
        },

        {
          text: {
            ru: 'Добавлены виджеты «Схемы» и «Документация».',
            en: 'Added the Schemes and Documentation widgets.',
          },

          image: widgetsListImage,

          imageAlt: {
            ru: 'Демонстрация виджетов',
            en: 'Widget demonstration',
          },
        },
      ],
    },

    {
      title: {
        ru: 'Обновлён раздел «О приложении»',
        en: 'Updated the About section',
      },

      details: [
        {
          text: {
            ru: 'Информация о приложении перенесена на отдельную страницу.',
            en: 'Application information has been moved to a separate page.',
          },
        },

        {
          text: {
            ru: 'Добавлено отображение версии приложения и сведений о подписке.',
            en: 'Added application version and subscription information.',
          },
        },

        {
          text: {
            ru: 'Добавлены ссылки на сайты продукта и разработчика.',
            en: 'Added links to the product and developer websites.',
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
            ru: 'Исправлены обнаруженные ошибки и улучшена стабильность работы приложения.',
            en: 'Fixed known issues and improved application stability.',
          },
        },
      ],
    },
  ],
})
