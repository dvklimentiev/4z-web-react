/**
 *    Java Script
 *	 date: 02.10.2018
 *	 changed: 03.06.2024 ver. 4.7.1
 *	 company: 4Z Ltd.
 *    Resource File
 *    (c) Copyright: 2016-2024, Autor: Klimentiev Dmitry Vladimirovich
 *    email: dvklimentiev@gmail.com tel: +79058373107
 *    All right reserved
 */

import iconDataset from '../assets/img/general/icon_dataset.jpg'
import iconDataset2 from '../assets/img/general/icon_dataset2d.jpg'

const GRes = {
  G: {
    href: 'https://',
    // wss: {protocol: "ws", servername: "node0.4z.local", port: "8997"},
    wss: { protocol: 'wss', servername: 'node0.4zd.webtm.ru', port: '8997' },
    number_downloaded_messages: 9,
    number_initially_downloaded_messages: 30,
    sent_files_max_size: 8388608,
    user_system_id: 0,
    user_local_accounts_list: '_GWLal',
    device_local_token: '_GRefreshToken',
  },
  App: {
    name: '4Z Dispatcher Application',
    about: { ru: '4Z Dispatcher Application', en: '4Z Dispatcher Application' },
    ver: '4.7.0',
    ver_name: 'Light Side',
    copyright: {
      ru: 'Ltd. Все права защищены.',
      en: '(с)Ltd. All rights reserved',
    },
    languages: ['en', 'ru'],
    source: {
      update: { url: 'https://www.chelzeo.ru/' },
      download: { url: 'https://www.chelzeo.ru/' },
      docs: { url: 'https://www.chelzeo.ru/' },
      widget: { url: 'https://www.chelzeo.ru/' },
      signup: { url: 'https://www.chelzeo.ru/' },
    },
    style: {
      colors: {
        '#1976D2': { name: { ru: 'Gravity', en: 'Gravity' } },
        '#30d5c8': { name: { ru: 'Бирюзовый', en: 'Turquoise' } },
        '#ff3977': { name: { ru: 'Дикий арбуз', en: 'Wild watermelon' } },
        '#00b3ee': { name: { ru: 'Морозное небо', en: 'Frosty sky' } },
        '#0c9fc4': {
          name: { ru: 'Глубина (по умолчанию)', en: 'Depth (default)' },
        },
        '#5b5bf5': { name: { ru: 'Аспидно-голубой', en: 'Blue' } },
        '#6fabab': { name: { ru: 'Фантом', en: 'DarkSlateGray' } },
        '#DC143C': { name: { ru: 'Малиновый', en: 'Crimson' } },
        '#ff5f14': { name: { ru: 'Терракот', en: 'OrangeRed' } },
        '#6A5ACD': { name: { ru: 'Аспидно-синий', en: 'SlateBlue' } },
        '#ffca42': { name: { ru: 'Золото', en: 'Gold' } },
        '#007a00': { name: { ru: 'Зеленый лес', en: 'ForestGreen' } },
        '#008080': { name: { ru: 'Чирок', en: 'Teal' } },
      },
    },
  },
  Auth: {
    intro: {
      ru: 'Войдите, чтобы продолжить',
      en: 'Sign in using your Gravity account',
    },
    responce: {
      r_100: { ru: 'Пароль успешно изменен', en: 'Recovery successful' },
      r_101: { ru: 'Код подтверждения выслан', en: 'Verification code sent' },
      r_102: {
        ru: 'Ошибка восстановления пароля',
        en: 'Password recovery error',
      },
      r_200: { ru: 'Успешно', en: 'Successfully' },
      r_203: {
        ru: 'Данный пользователь уже авторизован. Закройте другие сессии, либо повторите попытку позже',
        en: 'This user is already authorized. Contact us later',
      },
      r_404: {
        ru: 'Неправильное имя пользователя или пароль',
        en: 'Incorrect username or password',
      },
      r_413: {
        ru: 'Превышено число попыток',
        en: 'Exceeded number of attempts',
      },
      r_501: {
        ru: 'Достигнуто максимальное число операторов',
        en: 'Maximum number of statements reached',
      },
      r_502: {
        ru: 'Неизвестная ошибка',
        en: 'Trow unknown error. See log to more',
      },
    },
    restore: { ru: 'Восстановить доступ', en: 'Restore access' },
    create: { ru: 'Создать аккаунт', en: 'Create Account' },
    select: {
      ru: 'Выберите аккаунт для входа',
      en: 'Choose an account to login',
    },
    add: { ru: 'Другая учетная запись', en: 'Other account' },
    signin: { ru: 'Войти', en: 'Sign In' },
    onload: { ru: 'Авторизация', en: 'Authorization' },
    join: { ru: 'Присоединяйся сейчас', en: 'Join Now' },
    recovery: { ru: 'Забыли пароль', en: 'Forgot your password?' },
  },
  Greeting: {
    caption: { ru: 'Приветствуем Вас!', en: 'Welcome you!' },
    show: { ru: 'Больше не показывать', en: 'No longer show' },
    source: { ru: '/docs/greeting-ru.html', en: '/docs/greeting-en.html' },
  },
  Units: {
    dayWithNum: { ru: ['день', 'дня', 'дней'], en: ['d', 'days', 'days'] },
    days: { ru: 'дней', en: 'days' },
    sec: { ru: 'с', en: 's' },
    sec: { ru: 'с', en: 's' },
    min: { ru: 'мин', en: 'min' },
    hour: { ru: 'ч', en: 'h' },
    message: { ru: 'сообщ.', en: 'mess.' },
    timeOf: {
      morning: { ru: 'Доброе утро', en: 'Good morning' },
      day: { ru: 'Добрый день', en: 'Good day' },
      evening: { ru: 'Добрый вечер', en: 'Good evening' },
      night: { ru: 'Доброй ночи', en: 'Good night' },
    },
    bool: {
      true: { ru: 'Да', en: 'Yes' },
      false: { ru: 'Нет', en: 'No' },
    },
  },
  Primitives: {
    Boolean: {
      0: { name: { ru: 'Ложь', en: 'False' } },
      1: { name: { ru: 'Истина', en: 'True' } },
    },
    YesNo: {
      0: { name: { ru: 'Нет', en: 'No' } },
      1: { name: { ru: 'Да', en: 'Yes' } },
    },
    AllowDeny: {
      0: { name: { ru: 'Запрещено', en: 'Deny' } },
      1: { name: { ru: 'Разрешено', en: 'Allow' } },
    },
  },
  Links: {
    directlink: { ru: 'Прямая ссылка', en: 'Direct link' },
    reflink: { ru: 'Реферальная ссылка', en: 'Referral link' },
    internallink: { ru: 'Внутренняя ссылка', en: 'Internal link' },
  },
  Fields: {
    any: {
      caption: { ru: '', en: '' },
      placeholder: { ru: '', en: '' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    description: {
      caption: { ru: 'Описание', en: 'Description' },
      placeholder: { ru: 'Описание', en: 'Description' },
    },
    comment: {
      caption: { ru: 'Комментарий', en: 'Comment' },
      placeholder: { ru: 'Комментарий', en: 'Comment' },
    },
    companydetail: {
      caption: { ru: 'Профиль организации', en: 'Company Profile' },
    },
    name: {
      caption: { ru: 'Имя', en: 'Name' },
      placeholder: { ru: 'Иванов Иван Иванович', en: 'Oliver Abramson' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    author: {
      caption: { ru: 'Автор', en: 'Author' },
      placeholder: { ru: 'Иванов Иван Иванович', en: 'Oliver Abramson' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    create: {
      caption: { ru: 'Создан', en: 'Create' },
      placeholder: { ru: '00.00.0000', en: '00.00.0000' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    update: {
      caption: { ru: 'Изменен', en: 'Update' },
      placeholder: { ru: '00.00.0000', en: '00.00.0000' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    contactperson: {
      caption: { ru: 'Контактное лицо', en: 'Сontact person' },
      placeholder: { ru: 'Контактное лицо', en: 'Сontact person' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    title: {
      caption: { ru: 'Наименование', en: 'Title' },
      placeholder: { ru: 'Наименование', en: 'Title' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    companyname: {
      caption: { ru: 'Наименование организации', en: 'Company name' },
      placeholder: { ru: 'Наименование организации', en: 'Company name' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    companynamefull: {
      caption: { ru: 'Полное наименование', en: 'Company Name Full' },
      placeholder: {
        ru: 'Полное наименование организации',
        en: 'Company Name Full',
      },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    text: {
      caption: { ru: 'Текст', en: 'Text' },
      placeholder: { ru: 'Текст', en: 'Text' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
    },
    mail: {
      caption: { ru: 'Электронная почта', en: 'Email' },
      placeholder: { ru: 'mail@site.com', en: 'mail@site.com' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: {
        ru: 'Укажите корректный e-mail',
        en: 'Please enter a valid e-mail',
      },
      exist: {
        ru: 'Такой e-mail уже зарегистрирован',
        en: 'This e-mail address has already been registered',
      },
    },
    login: {
      caption: { ru: 'Имя пользователя', en: 'Login' },
      placeholder: { ru: 'mail@site.com', en: 'mail@site.com' },
      notexist: {
        ru: 'Такой e-mail не зарегистрирован',
        en: 'This e-mail address has not registered',
      },
    },
    phone: {
      caption: { ru: 'Телефон', en: 'Phone' },
      placeholder: { ru: '+7(999) 999-99-99', en: '+7(999) 999-99-99' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: {
        ru: 'Укажите корректный номер телефона',
        en: 'Please enter a valid phone number',
      },
      exist: {
        ru: 'Такой телефон уже зарегистрирован',
        en: 'This phone number has already been registered',
      },
    },
    company: {
      caption: { ru: 'Организация', en: 'Company' },
      placeholder: { ru: 'Наименование организации', en: ' Company name' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: {
        ru: 'Укажите корректное значение',
        en: 'Please enter a valid value',
      },
    },
    job: {
      caption: { ru: 'Должность', en: 'Job' },
      placeholder: { ru: 'Консультант', en: 'Agent' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: {
        ru: 'Укажите корректное значение',
        en: 'Please enter a valid value',
      },
    },
    admin: {
      caption: { ru: 'Администратор', en: 'Admin' },
      placeholder: { ru: '', en: '' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: {
        ru: 'Укажите корректное значение',
        en: 'Please enter a valid value',
      },
    },
    url: {
      caption: { ru: 'URL', en: 'URL' },
      placeholder: { ru: 'https://www.site.com', en: 'https://www.site.com' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: { ru: 'Укажите корректный URL', en: 'Please enter a valid URL' },
      exist: {
        ru: 'Такой URL уже зарегистрирован',
        en: 'This URL has already been registered',
      },
    },
    website: {
      caption: { ru: 'Адрес Вашего вебсайта', en: 'Your website URL' },
      placeholder: { ru: 'https://www.site.com', en: 'https://www.site.com' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: { ru: 'Укажите корректный URL', en: 'Please enter a valid URL' },
      exist: {
        ru: 'Такой URL уже зарегистрирован',
        en: 'This URL has already been registered',
      },
    },
    password: {
      caption: { ru: 'Пароль для входа в систему', en: 'Password' },
      placeholder: { ru: 'Пароль', en: 'Password' },
      empty: { ru: 'Укажите пароль', en: 'Enter password' },
      simple: {
        ru: 'Пароль слишком простой',
        en: 'The password is too simple',
      },
      rating: { SIMPLE: 1, MEDIUM: 2, COMPLEX: 3 },
    },
    passwordagain: {
      caption: { ru: 'Пароль повторно', en: 'Password  Again' },
      placeholder: { ru: 'Пароль повторно', en: 'Password Again' },
      empty: { ru: 'Укажите пароль', en: 'Enter password' },
    },
    search: {
      caption: { ru: 'Поиск', en: 'Search' },
      placeholder: { ru: 'Поиск', en: 'Search' },
      empty: { ru: 'empty', en: 'empty' },
    },
    inn: {
      caption: { ru: 'ИНН', en: 'INN' },
      placeholder: { ru: 'ИНН', en: 'INN' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: { ru: 'Укажите корректный ИНН', en: 'Please enter a valid INN' },
      exist: {
        ru: 'Такой ИНН уже зарегистрирован',
        en: 'This INN has already been registered',
      },
    },
    kpp: {
      caption: { ru: 'КПП', en: 'KPP' },
      placeholder: { ru: 'КПП', en: 'KPP' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: { ru: 'Укажите корректный КПП', en: 'Please enter a valid KPP' },
    },
    ogrn: {
      caption: { ru: 'ОГРН', en: 'OGRN' },
      placeholder: { ru: 'ОГРН', en: 'OGRN' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: { ru: 'Укажите корректный ОГРН', en: 'Please enter a valid OGRN' },
      exist: {
        ru: 'Такой ОГРН уже зарегистрирован',
        en: 'This OGRN has already been registered',
      },
    },
    address: {
      caption: { ru: 'Адрес', en: 'Address' },
      placeholder: { ru: 'Адрес', en: 'Address' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: {
        ru: 'Укажите корректный адрес',
        en: 'Please enter a valid address',
      },
    },
    mailingaddress: {
      caption: { ru: 'Адрес для корреспондеции', en: 'Mailing Address' },
      placeholder: { ru: 'Адрес для корреспондеции', en: 'Mailing Address' },
      empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      error: {
        ru: 'Укажите корректный адрес',
        en: 'Please enter a valid address',
      },
    },
    sitevisits: {
      caption: { ru: 'Посещений сайта', en: 'Site visits' },
      placeholder: { ru: 'Посещений сайта', en: 'Site visits' },
    },
    pagesviewed: {
      caption: { ru: 'Просмотрено страниц', en: 'Pages viewed' },
      placeholder: { ru: 'Просмотрено страниц', en: 'Pages viewed' },
    },
    remoteAdress: {
      caption: { ru: 'IP', en: 'IP' },
      placeholder: { ru: 'IP', en: 'IP' },
    },
    crm: {
      caption: { ru: 'Интеграция с CRM', en: 'Integration with CRM' },
      placeholder: { ru: 'Интеграция с CRM', en: 'Integration with CRM' },
    },
    crmAmo: {
      caption: { ru: 'Интеграция с amoCRM', en: 'Integration with amoCRM' },
      placeholder: { ru: 'Интеграция с amoCRM', en: 'Integration with amoCRM' },
    },
    crmBx24: {
      caption: {
        ru: 'Интеграция с Bitrix 24',
        en: 'Integration with Bitrix 24',
      },
      placeholder: {
        ru: 'Интеграция с Bitrix 24',
        en: 'Integration with Bitrix 24',
      },
    },
    crmId: {
      caption: { ru: 'Контакт', en: 'Contact' },
      placeholder: { ru: '12345', en: '12345' },
    },
    leadId: {
      caption: { ru: 'Лид', en: 'Lead' },
      placeholder: { ru: '12345', en: '12345' },
    },
    capsLock: {
      caption: { ru: 'Caps Lock включен', en: 'Caps Lock on' },
      placeholder: { ru: 'Caps Lock включен', en: 'Caps Lock on' },
    },
    assign: {
      caption: { ru: 'Опреаторы', en: 'Agents' },
      placeholder: { ru: 'Выберите операторов', en: 'Select Agents' },
    },
    verifycationCode: {
      caption: { ru: 'Проверочный код', en: 'Verification Code' },
      placeholder: {
        ru: 'Полученный проверочный код',
        en: 'Received verification code',
      },
    },
  },
  Images: {
    iconNotification:
      'data:image/png;base64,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',
    emoji: [
      '😀',
      '😅',
      '😊',
      '😌',
      '😎',
      '😒',
      '😃',
      '😇',
      '😚',
      '🤪',
      '😛',
      '😞',
      '😄',
      '🤣',
      '🙂',
      '😋',
      '🤨',
      '😔',
      '😁',
      '😷',
    ],
  },
  Date: {
    today: { ru: 'Сегодня', en: 'today' },
  },
  Form: {
    error: {
      ru: 'Форма заполнена неверно',
      en: 'The form is not filled in correctly',
    },
    update: { ru: 'Данные успешно сохранены', en: 'Saved successfully' },
  },
  Modal: {
    sendmail: {
      caption: { ru: 'Отправить диалог', en: 'Dialog sending' },
      body: {
        ru: 'Диалог будет отправлен следующим операторам: ',
        en: 'The dialogue will be sent to: ',
      },
      done: { ru: 'Диалог отправлен', en: 'Dialogue sent' },
    },
    leave: {
      caption: { ru: 'Покинуть диалог', en: 'Dialog exit' },
      body: {
        ru: 'Вы хотите покинуть диалог?',
        en: 'You want to leave the dialogue',
      },
    },
    transfer: {
      caption: { ru: 'Передать диалог', en: 'Invite user to the dialogue' },
      body: {
        ru: 'Вы хотите передать диалог ',
        en: 'You want invite to the dialogue',
      },
      success: { ru: 'Приглашение отправлено', en: 'Invitation sent to' },
    },
    toaccept: {
      caption: { ru: 'Приглашение вступить в диалог', en: 'Dialog Invitation' },
      body: {
        ru: 'приглашает Вас присоедениться к диалогу.',
        en: 'invites you to join the dialogue.',
      },
    },
    exit: {
      caption: { ru: 'Выход из учетной записи', en: 'Logout' },
      body: {
        ru: 'Вы действительно хотите выйти из учетной записи?',
        en: 'Do you really want to logout?',
      },
    },
    close: {
      caption: { ru: 'Закрыть приложение', en: 'Exit' },
      body: {
        ru: 'Вы действительно хотите закрыть приложение?',
        en: 'Do you really want to exit?',
      },
    },
  },
  Dialog: {
    fromMe: { ru: 'Вы: ', en: 'Me: ' },
    file: { ru: '[Файл]', en: '[File]' },
    image: { ru: '[Изображение]', en: '[Image]' },
    type: { ru: 'Пишет: ', en: 'Typing: ' },
    draft: { ru: 'Черновик: ', en: 'Draft: ' },
    accept: { ru: 'присоеденился к диалогу', en: 'joined the dialogue' },
    close: { ru: 'Диалог завершен', en: 'The dialogue is over' },
    closeAt: {
      ru: 'Диалог завершен %s1 в %s2',
      en: 'The dialogue is over %s1 at %s2',
    },
    closeAtTime: {
      ru: 'Диалог завершен в %s',
      en: 'The dialogue is over at %s',
    },
    hasleftMessage: {
      ru: 'Вы по-прежнему можете отправлять сообщения,<br>посетитель получит их при следующем визите',
      en: 'You can still send messages.<br>Visitor will receive them on the next visit',
    },
    hasleftTitle: {
      ru: 'Посетитель покинул сайт',
      en: 'The visitor has left the site',
    },
    hasleftTitleAt: {
      ru: 'Посетитель покинул сайт %s1 в %s2',
      en: 'The visitor has left the site %s1 at %s2',
    },
    hasleftTitleAtTime: {
      ru: 'Посетитель покинул сайт в %s',
      en: 'The visitor has left the site at %s',
    },
    resumeTitleAt: { ru: 'Диалог возобновлен', en: 'Dialogue resumed' },
    resumeTitleAt: {
      ru: 'Диалог возобновлен %s1 в %s2',
      en: 'Dialogue resumed %s1 at %s2',
    },
    resumeTitleAtTime: {
      ru: 'Диалог возобновлен в %s',
      en: 'Dialogue resumed at %s',
    },
    resumeMessage: {
      ru: 'Посетитель покинул сайт. Отправленные сообщения<br>посетитель получит при следующем визите',
      en: 'The visitor has left the site. The sent messages will<br>be received by the visitor on the next visit',
    },
    blocked: {
      ru: 'Посетитель заблокирован. Вы не можете<br>получать или отправлять ему сообщения',
      en: 'The visitor is blocked. You cannot<br>receive or send messages to him',
    },
  },
  DialogsList: {
    popupmenu: {
      items: {
        0: {
          index: 1,
          type: 'item',
          name: 'forward',
          caption: { ru: 'Передать', en: 'Forward' },
          enabled: true,
        },
        1: {
          index: 2,
          type: 'item',
          name: 'send',
          caption: { ru: 'Переслать', en: 'Send' },
          enabled: true,
        },
        2: {
          index: 3,
          type: 'item',
          name: 'close',
          caption: { ru: 'Закрыть', en: 'Close' },
          enabled: true,
        },
      },
      mode: {
        normal: [1, 2],
        owned: [0, 1, 2],
        netstate: [1, 2],
      },
    },
  },
  DialogTape: {
    dialog: {
      popupmenu: {
        items: {
          0: {
            index: 1,
            type: 'item',
            name: 'forward',
            caption: { ru: 'Редактировать', en: 'Edit' },
            enabled: true,
          },
          1: {
            index: 2,
            type: 'item',
            name: 'copy',
            caption: { ru: 'Копировать', en: 'Copy' },
            enabled: true,
          },
        },
      },
    },
    archive: {
      popupmenu: {
        items: {
          0: {
            index: 2,
            type: 'item',
            name: 'copy',
            caption: { ru: 'Копировать', en: 'Copy' },
            enabled: true,
          },
        },
      },
    },
  },
  DialogInput: {
    popupmenu: {
      items: {
        0: {
          index: 1,
          type: 'item',
          name: 'past',
          caption: { ru: 'Вставить', en: 'Paste' },
          enabled: true,
        },
        1: { index: -1, type: 'selector' },
        3: {
          index: 3,
          type: 'item',
          name: 'history',
          caption: { ru: 'История', en: 'History' },
          enabled: true,
        },
      },
    },
  },
  History: {
    item: {
      default: { ru: 'Страница', en: 'Page' },
    },
    list: {
      state: {
        name: 'satate',
        sortable: false,
        caption: { ru: 'Статус', en: 'State' },
      },
      page: {
        name: 'page',
        sortable: false,
        caption: { ru: 'Страница', en: 'Page' },
      },
      referrer: {
        name: 'referrer',
        sortable: false,
        caption: { ru: 'Источник', en: 'Referrer' },
      },
      uptime: {
        name: 'uptime',
        sortable: false,
        caption: { ru: 'Время на странице', en: 'Uptime' },
      },
    },
  },
  Participants: {
    item: {
      default: { ru: 'Участник', en: 'Participant' },
    },
    list: {
      icon: { name: 'icon', sortable: false, caption: { ru: '', en: '' } },
      name: {
        name: 'name',
        sortable: false,
        caption: { ru: 'Пользователь', en: 'User' },
      },
      job: {
        name: 'job',
        sortable: false,
        caption: { ru: 'Должность', en: 'Job' },
      },
    },
  },
  Visitor: {
    close: {
      ru: 'Посетитель покинул сайт',
      en: 'The visitor has left the site',
    },
    modals: {
      remove: {
        caption: { ru: 'Удаление записи', en: 'Delete record' },
        body: { ru: 'Удалить текущую запись?', en: 'Delete current record?' },
        done: {
          ru: 'Запись успешно удалена',
          en: 'Record deleted successfully',
        },
      },
    },
    item: {
      default: { ru: 'Посетитель', en: 'New Visitor' },
    },
    detail: {
      caption: { ru: 'Посетитель', en: 'Visitor' },
      tabs: {
        link: { ru: 'Соединение', en: 'Link' },
        actions: { ru: 'Действия', en: 'Actions' },
        participants: { ru: 'Участники', en: 'Participants' },
      },
    },
    list: {
      name: {
        name: 'name',
        sortable: true,
        caption: { ru: 'Посетитель', en: 'Visitor' },
      },
      history: {
        name: 'history',
        sortable: true,
        caption: { ru: 'Страница', en: 'Page' },
      },
      referrer: {
        name: 'referrer',
        sortable: true,
        caption: { ru: 'Источник', en: 'Referrer' },
      },
      line: {
        name: 'line',
        sortable: true,
        caption: { ru: 'Канал', en: 'Chanel' },
      },
      messages: {
        name: 'messages',
        sortable: true,
        caption: { ru: 'Сообщений', en: 'Messages' },
      },
      visitnum: {
        name: 'visitnum',
        sortable: true,
        caption: { ru: 'Посещений', en: 'Visit' },
      },
      trek: {
        name: 'trek',
        sortable: true,
        caption: { ru: 'Переходов', en: 'Trek' },
      },
      uptime: {
        name: 'uptime',
        sortable: true,
        caption: { ru: 'Время на сайте', en: 'Uptime' },
      },
      users: {
        name: 'users',
        sortable: true,
        caption: { ru: 'Оператор', en: 'Agent' },
      },
    },
    result: {
      empty: { ru: 'Нет посетителей', en: 'No visitors' },
    },
    popupmenu: {
      items: {
        0: {
          index: 1,
          type: 'item',
          name: 'view',
          caption: { ru: 'Просмотр', en: 'View' },
          enabled: true,
        },
        1: {
          index: 2,
          type: 'item',
          name: 'start',
          caption: { ru: 'Диалог', en: 'Dialogue' },
          enabled: true,
        },
        2: { index: -1, type: 'selector' },
        3: {
          index: 3,
          type: 'item',
          name: 'delete',
          caption: { ru: 'Удалить', en: 'Delete' },
          enabled: true,
        },
      },
      mode: {
        online: [0, 1],
        offline: [0, 1, 2, 3],
        blocked: [0, 2, 3],
      },
    },
    amoCrm: {
      menu: {
        0: {
          index: 0,
          type: 'item',
          name: 'amo.create',
          caption: { ru: 'Новый', en: 'Create' },
          enabled: false,
        },
        1: {
          index: 1,
          type: 'item',
          name: 'amo.update',
          caption: { ru: 'Обновить', en: 'Update' },
          enabled: true,
        },
        2: { index: -1, type: 'selector' },
        3: {
          index: 2,
          type: 'item',
          name: 'amo.synchronize',
          caption: { ru: 'Синхронизировать', en: 'Synchronize' },
          enabled: false,
        },
      },
    },
    b24Crm: {
      menu: {
        0: {
          index: 0,
          type: 'item',
          name: 'b24.create',
          caption: { ru: 'Новый', en: 'Create' },
          enabled: false,
        },
        1: {
          index: 1,
          type: 'item',
          name: 'b24.update',
          caption: { ru: 'Обновить', en: 'Update' },
          enabled: true,
        },
        2: { index: -1, type: 'selector' },
        3: {
          index: 2,
          type: 'item',
          name: 'b24.synchronize',
          caption: { ru: 'Синхронизировать', en: 'Synchronize' },
          enabled: false,
        },
      },
    },
    license: {
      reduce: {
        ru: 'Режим ограниченной функциональности',
        en: 'Reduced functionality mode',
      },
      reduce_value: {
        ru: 'Геолокация посетителя, статистика, интеграция с CRM и некотороые другие функции недоступны',
        en: 'Geolocation, Statistics, CRM integration and some other features are not available',
      },
    },
  },
  Archives: {
    create: {
      caption: { ru: 'Новый Dataset', en: 'New Dataset' },
    },
    remove: {
      caption: { ru: 'Удаление Dataset', en: 'Remove Dataset' },
      body: {
        ru: "Вы хотите удалить узел '%s' и все его дочерние элементы",
        en: "You want remove node '%s' and all its children",
      },
    },
    list: {
      name: {
        name: 'name',
        sortable: true,
        caption: { ru: 'Посетитель', en: 'Visitor' },
      },
      date: {
        name: 'date',
        sortable: true,
        caption: { ru: 'Дата', en: 'Date' },
      },
      duration: {
        name: 'duration',
        sortable: true,
        caption: { ru: 'Длительность', en: 'Duration' },
      },
      rate: {
        name: 'rate',
        sortable: false,
        caption: { ru: 'Отклик', en: 'Rate' },
      },
      chanel: {
        name: 'linename',
        sortable: true,
        caption: { ru: 'Канал', en: 'Chanel' },
      },
      referrer: {
        name: 'referrer',
        sortable: true,
        caption: { ru: 'Источник', en: 'Referrer' },
      },
    },
    listitem: {
      icon: iconDataset,

      popupmenu: {
        items: {
          0: {
            index: 1,
            type: 'item',
            name: 'addItem',
            caption: { ru: 'Новый Dataset', en: 'New Dataset' },
            enabled: true,
          },
          1: {
            index: 3,
            type: 'item',
            name: 'edit',
            caption: { ru: 'Редактировать', en: 'Edit' },
            enabled: true,
          },
          2: { index: -1, type: 'selector' },
          3: {
            index: 4,
            type: 'item',
            name: 'remove',
            caption: { ru: 'Удалить', en: 'Remove' },
            enabled: true,
          },
        },
      },
      type: {
        incoming: { ru: 'Входящий диалог', en: 'Incoming call' },
        outgoing: { ru: 'Исходящий диалог', en: 'Outgoing call' },
        missed: { ru: 'Пропущенный диалог', en: 'Missed call' },
      },
    },
    listSection: {
      icon: iconDataset2,

      popupmenu: {
        items: {
          0: {
            index: 1,
            type: 'item',
            name: 'addItem',
            caption: { ru: 'Новый Dataset', en: 'New Dataset' },
            enabled: true,
          },
          1: {
            index: 3,
            type: 'item',
            name: 'edit',
            caption: { ru: 'Редактировать', en: 'Edit' },
            enabled: true,
          },
          2: { index: -1, type: 'selector' },
          3: {
            index: 4,
            type: 'item',
            name: 'remove',
            caption: { ru: 'Удалить', en: 'Remove' },
            enabled: true,
          },
        },
      },
    },
    result: {
      empty: { ru: 'Журнал пуст', en: 'No records' },
    },
    filter: {
      period: {
        name: { ru: 'Период', en: 'Period' },
        values: {
          all: { name: { ru: 'За все время', en: 'All time' } },
          day: { name: { ru: 'За сегодня', en: 'Today' } },
          week: { name: { ru: 'За 7 дней', en: 'For 7 days' } },
          weekbegin: { name: { ru: 'С начала недели', en: 'This week' } },
          month: { name: { ru: 'С начала месяца', en: 'Month' } },
          year: { name: { ru: 'С начала года', en: 'Year' } },
        },
        default_value: 'week',
      },
      users: {
        name: { ru: 'Операторы', en: 'Agents' },
        values: {
          0: { name: { ru: 'Все операторы', en: 'All Agents' } },
        },
        default_value: 0,
      },
      lines: {
        name: { ru: 'Каналы', en: 'Chanels' },
        values: {
          0: { name: { ru: 'Все каналы', en: 'All chanels' } },
        },
        default_value: 0,
      },
      convers: {
        name: { ru: 'Конверсия', en: 'Сonversations' },
        values: {
          all: { name: { ru: 'Все', en: 'All Сonversations' } },
          in: { name: { ru: 'Входящие', en: 'Incoming' } },
          out: { name: { ru: 'Исходящие', en: 'Outgoing' } },
          mis: { name: { ru: 'Пропущенные', en: 'Missed' } },
        },
        default_value: 'all',
      },
      clear: { name: { ru: 'Очистить фильтр', en: 'Reset filter' } },
    },
    popupmenu: {
      items: {
        0: {
          index: 1,
          type: 'item',
          name: 'view',
          caption: { ru: 'Просмотр', en: 'View' },
          enabled: true,
        },
        1: {
          index: 2,
          type: 'item',
          name: 'resume',
          caption: { ru: 'Возобновить диалог', en: 'Resume Dialogue' },
          enabled: true,
        },
        2: { index: -1, type: 'selector' },
        3: {
          index: 3,
          type: 'item',
          name: 'delete',
          caption: { ru: 'Удалить', en: 'Delete' },
          enabled: true,
        },
      },
    },
    modals: {
      remove: {
        caption: { ru: 'Удаление записи', en: 'Delete record' },
        body: { ru: 'Удалить текущую запись?', en: 'Delete current record?' },
        done: {
          ru: 'Запись успешно удалена',
          en: 'Record deleted successfully',
        },
      },
    },
  },

  User: {
    caption: { ru: 'Список пользователей', en: 'Users list' },
    close: { ru: '', en: '' },
    list: {
      index: { name: 'index', sortable: false, caption: { ru: '', en: '' } },
      state: { name: 'state', sortable: true, caption: { ru: '', en: '' } },
      name: {
        name: 'name',
        sortable: true,
        caption: { ru: 'Пользователь', en: 'User' },
      },
      job: {
        name: 'job',
        sortable: true,
        caption: { ru: 'Должность', en: 'Job' },
      },
      mail: {
        name: 'mail',
        sortable: true,
        caption: { ru: 'Почта', en: 'Email' },
      },
      phone: {
        name: 'phone',
        sortable: true,
        caption: { ru: 'Телефон', en: 'Phone Number' },
      },
    },
    assignList: {
      name: {
        name: 'name',
        sortable: false,
        caption: { ru: 'Пользователь', en: 'User' },
      },
    },
    result: {
      empty: { ru: 'Список пуст', en: 'No records' },
    },
    popupmenu: {
      items: {
        0: {
          index: 1,
          type: 'item',
          name: 'edit',
          caption: { ru: 'Редактировать', en: 'Edit' },
          enabled: true,
        },
        1: { index: -1, type: 'selector' },
        2: {
          index: 2,
          type: 'item',
          name: 'delete',
          caption: { ru: 'Удалить', en: 'Delete' },
          enabled: true,
        },
      },
    },
    modals: {
      pwdchange: {
        caption: { ru: 'Изменение пароля', en: 'Change Password' },
        done: {
          ru: 'Пароль успешно изменен',
          en: 'Password changed successfully',
        },
      },
      access: {
        error: {
          caption: { ru: 'Ошибка доступа', en: 'Access Error' },
          message: { ru: 'Операция недопустима', en: 'Operation not allowed' },
        },
      },
    },
  },
  Button: {
    Ok: { ru: 'Ok', en: 'Ok' },
    Yes: { ru: 'Да', en: 'Yes' },
    No: { ru: 'Нет', en: 'No' },
    Cancel: { ru: 'Отмена', en: 'Cancel' },
    Delete: { ru: 'Удалить', en: 'Delete' },
    Save: { ru: 'Сохранить', en: 'Save' },
    Add: { ru: 'Добавить', en: 'Add' },
    Edit: { ru: 'Редактировать', en: 'Edit' },
    Remove: { ru: 'Удалить', en: 'Remove' },
    Close: { ru: 'Закрыть', en: 'Close' },
    Prev: { ru: 'Назад', en: 'Prev' },
    Next: { ru: 'Далее', en: 'Next' },
    Download: { ru: 'Скачать', en: 'Download' },
    Upload: { ru: 'Загрузить', en: 'Upload' },
    Dialog: { ru: 'Диалог', en: 'object' },
    Change: { ru: 'Изменить', en: 'Change' },
    ChangePassword: { ru: 'Изменить пароль', en: 'Change Password' },
    RecoveryPassword: { ru: 'Восстановить пароль', en: 'Recovery Password' },
    Blocked: { ru: 'Блокировать', en: 'Blocked' },
    Unblocked: { ru: 'Разблокировать', en: 'Unblocked' },
    Exit: { ru: 'Выход', en: 'Exit' },
    Purchase: { ru: 'Оформить подписку', en: 'Purchase' },
    Skip: { ru: 'Пропустить', en: 'Skip' },
    Transfer: { ru: 'Передать', en: 'Transfer' },
    Forward: { ru: 'Переслать', en: 'Forward' },
    Select: { ru: 'Выбрать', en: 'Select' },
    Resume: { ru: 'Возобновить диалог', en: 'Resume Dialogue' },
    Renew: { ru: 'Обновить', en: 'Renew' },
    SignUp: { ru: 'Регистрация', en: 'Sign Up' },
    Detail: { ru: '...', en: '...' },
    CompanyDetail: { ru: ' Профиль организации', en: 'Company Profile' },
    ToPlug: { ru: 'Создать интеграцию', en: 'To Plug' },
    CreateLead: { ru: 'Создать Лид', en: 'Create Lead' },
    Apply: { ru: 'Применить', en: 'Apply' },
    ZoomIn: { ru: 'Увеличить', en: 'ZoomIn' },
    ZoomOut: { ru: 'Уменьшить', en: 'ZoomOut' },
  },
  Edit: {
    message: { ru: 'Введите команду', en: 'Enter the command' },
  },
  Navigation: {
    application: {
      tag: 'application',
      name: { ru: 'Настройки', en: 'Settings' },
      caption: { ru: 'Настройки приложения', en: 'Application Settings' },
      access: true,
    },
    userprofile: {
      tag: 'userprofile',
      name: { ru: 'Профиль', en: 'Profile' },
      caption: { ru: 'Настройки профиля', en: 'Profile Settings' },
      access: true,
    },
    company: {
      tag: 'company',
      name: { ru: 'Профиль организации', en: 'Company Profile' },
      caption: { ru: 'Профиль организации', en: 'Company Profile' },
      access: false,
    },
    logininvite: {
      tag: 'logininvite',
      name: { ru: 'Пригласить', en: 'Invites' },
      caption: { ru: 'Пригласить', en: 'Invites' },
      access: true,
    },
    affiliate: {
      tag: 'affiliate',
      name: { ru: 'Партнерская программа', en: 'Affiliate Program' },
      caption: {
        ru: 'Партнерская программа (beta)',
        en: 'Affiliate Program (beta)',
      },
      access: true,
    },
    about: {
      tag: 'about',
      name: { ru: 'О программе', en: 'About' },
      caption: { ru: 'О программе', en: 'About' },
      access: true,
    },
    logout: {
      tag: 'logout',
      name: { ru: 'Другая учетная запись', en: 'Other account' },
      caption: { ru: 'Другая учетная запись', en: 'Other account' },
      access: true,
    },
    close: {
      tag: 'close',
      name: { ru: 'Закрыть', en: 'Close' },
      caption: { ru: 'Закрыть приложение', en: 'Close Application' },
      access: true,
    },
    feedback: {
      tag: 'feedback',
      name: { ru: 'Обратная связь', en: 'Feedback' },
      caption: { ru: 'Обратная связь', en: 'Feedback' },
      access: true,
    },
    dataline: {
      tag: 'dataline',
      name: { ru: 'Каналы связи', en: 'Data lines' },
      caption: { ru: 'Настройка каналов связи', en: 'Data lines settings' },
      access: false,
    },
  },
  Tab: {
    main: { name: { ru: 'Главная', en: 'Main' } },
    schemes: { name: { ru: 'Схемы', en: 'Schemes' } },
    equipments: { name: { ru: 'Оборудование', en: 'Equipments' } },
    analytics: { name: { ru: 'Аналитика', en: 'Analytics' } },
    settings: { name: { ru: 'Настройки', en: 'Settings' } },
    tariff: { name: { ru: 'Тарифы', en: 'Tariffs' } },
    favourites: { name: { ru: 'Избранное', en: 'Favourites' } },
  },
  Setting: {
    application: {
      name: { ru: 'Приложение', en: 'Application' },
      caption: { ru: 'Настройки приложения', en: 'Application Settings' },
    },
    userprofile: {
      name: { ru: 'Профиль пользователя', en: 'User Profile' },
      caption: { ru: 'Пользователь', en: 'User Profile' },
    },
    company: {
      name: { ru: 'Профиль организации', en: 'Company Profile' },
      caption: { ru: 'Организация', en: 'Company Profile' },
    },
    logininvite: {
      name: { ru: 'Пригласить', en: 'Invites' },
      caption: { ru: 'Пригласить', en: 'Invites' },
    },
    about: {
      name: { ru: 'О программе', en: 'About' },
      caption: { ru: 'О программе', en: 'About' },
    },
    logout: {
      name: { ru: 'Выход', en: 'Exit' },
      caption: { ru: 'Выход', en: 'Exit' },
    },
    dataline: {
      name: { ru: 'Каналы', en: 'Data lines' },
      caption: { ru: 'Настройка каналов связи', en: 'Data lines settings' },
      menu: {
        general: {
          name: { ru: 'Общие', en: 'General' },
          caption: { ru: 'Общие настройки', en: 'General settings' },
        },
        setup: {
          name: { ru: 'Установка', en: 'Setup' },
          caption: {
            ru: 'Установка виджета на сайт',
            en: 'Website Widget Setup',
          },
        },
        activeinvite: {
          name: { ru: 'Автоматические действия', en: 'Trigers' },
          caption: { ru: 'Автоматические действия', en: 'Trigers' },
        },
        wdgtset: {
          name: { ru: 'Виджет', en: 'Widget' },
          caption: {
            ru: 'Настройки виджета на сайте',
            en: 'Website Widget Settings',
          },
        },
        suggests: {
          name: { ru: 'Саджесты', en: 'Suggests' },
          caption: {
            ru: 'Подсказки для посетителя',
            en: 'Suggests for visitor',
          },
        },
        communications: {
          name: { ru: 'Дополнительные виды связи', en: 'Communication types' },
          caption: {
            ru: 'Дополнительные виды связи',
            en: 'Communication types',
          },
        },
        crm: {
          name: { ru: 'Интеграция с CRM', en: 'Integration with CRM' },
          caption: { ru: 'Интеграция c CRM', en: 'Integration with CRM' },
        },
        ym: {
          name: { ru: 'Яндекс.Метрика', en: 'Yandex.Metrica' },
          caption: { ru: 'Яндекс.Метрика', en: 'Yandex.Metrica' },
        },
      },
    },
    ym: {
      name: { ru: 'ym', en: 'ym' },
      caption: {
        ru: 'Интеграция с Yandex.Метрика (beta)',
        en: 'Integration with Yandex.Metrica (beta)',
      },
    },
    amoCrm: {
      name: { ru: 'amoCRM', en: 'amoCRM' },
      caption: {
        ru: 'Интеграция с amoCRM (beta)',
        en: 'Integration with amoCRM (beta)',
      },
    },
    bitrix: {
      name: { ru: 'Bitrix 24', en: 'Bitrix 24' },
      caption: {
        ru: 'Интеграция с Bitrix24 (beta)',
        en: 'Integration with Bitrix24 (beta)',
      },
    },
  },
  Company: {
    create: { ru: 'Новая организация', en: 'New Organization' },
    oncreate: {
      ru: 'Оператор успешно добавлен',
      en: 'New agent successfully added',
    },
    remove: { ru: 'Удалить оператора', en: 'Delete Agent' },
    confirm: { ru: 'Удалить оператора', en: 'Delete the agent' },
    onremove: {
      ru: 'Оператор упешно удален',
      en: 'Agent successfully deleted',
    },
    job_default: { ru: 'Консультант', en: 'Agent' },
  },
  Operator: {
    create: { ru: 'Новый оператор', en: 'New Agent' },
    oncreate: {
      ru: 'Оператор успешно добавлен',
      en: 'New agent successfully added',
    },
    remove: { ru: 'Удалить оператора', en: 'Delete Agent' },
    confirm: { ru: 'Удалить оператора', en: 'Delete the agent' },
    onremove: {
      ru: 'Оператор упешно удален',
      en: 'Agent successfully deleted',
    },
    job_default: { ru: 'Консультант', en: 'Agent' },
  },
  DB: {
    error: { ru: 'Ошибка записи', en: 'Write error' },
    onsave: { ru: 'Успешно сохранено', en: 'Saved successful' },
  },
  AppSettings: {
    language: {
      name: { ru: 'Язык', en: 'Language' },
      values: {
        auto: { name: { ru: 'Системный', en: 'System' } },
        ru: { name: { ru: 'Русский', en: 'Russian' } },
        en: { name: { ru: 'Английский', en: 'English' } },
      },
    },
    timezone: {
      name: { ru: 'Часовой пояс', en: 'Time Zone' },
      values: {
        'UTC+02': {
          name: { ru: 'UTC+02 Калининградское время', en: 'UTC+02' },
        },
        'UTC+03': {
          name: { ru: 'UTC+03 Московское время', en: 'UTC+03 Moskow' },
        },
        'UTC+04': { name: { ru: 'UTC+04 Самарское время', en: 'UTC+04' } },
        'UTC+05': {
          name: { ru: 'UTC+05 Екатеринбургское время', en: 'UTC+05' },
        },
        'UTC+06': { name: { ru: 'UTC+06 Омское время', en: 'UTC+06' } },
        'UTC+07': { name: { ru: 'UTC+07 Красноярское время', en: 'UTC+07' } },
        'UTC+08': { name: { ru: 'UTC+08 Иркутское время', en: 'UTC+08' } },
        'UTC+09': { name: { ru: 'UTC+09 Якутское время', en: 'UTC+09' } },
        'UTC+10': {
          name: { ru: 'UTC+10 Владивостокское время', en: 'UTC+10' },
        },
        'UTC+11': {
          name: { ru: 'UTC+11 Среднеколымское время', en: 'UTC+11' },
        },
        'UTC+12': { name: { ru: 'UTC+12 Камчатское время', en: 'UTC+12' } },
      },
    },
    visitorclear: {
      name: {
        ru: 'Удалять из списка посетителей, покинувших сайт',
        en: 'Remove visitors who left the site',
      },
    },
    currentinterrupt: {
      name: {
        ru: 'Закрывать текущий диалог с посетителем, покинувшим сайт',
        en: 'Close the current dialog if the visitor has left the site',
      },
    },
    dialogclear: {
      name: {
        ru: 'Удалять диалоги с посетителями, покинувшими сайт',
        en: 'Remove dialogs of visitors who have left the site',
      },
    },
    noticesound: {
      name: {
        ru: 'Включить звуковые уведомления',
        en: 'Enable sound notifications',
      },
    },
    messagesound: {
      name: {
        ru: 'Звук приходящего сообщения',
        en: 'Enable sound of the incoming message',
      },
    },
    notice: {
      name: {
        ru: 'Включить системные уведомления',
        en: 'Enable system notifications',
      },
    },
    appnotice: {
      name: {
        ru: 'Включить уведомления приложения',
        en: 'Enable Application notifications',
      },
    },
    noticeaccept: {
      name: {
        ru: 'Другой оператор принял диалог',
        en: 'Another operator accepted the dialogue',
      },
    },
    hotKeyPrefixCtrl: {
      name: { ru: 'Ctrl + ', en: 'Ctrl + ' },
    },
    hotKeyDialogThink: {
      name: { ru: 'Быстрые фразы, сайджесты', en: 'Quick phrases' },
    },
    hotKeyDialogOpen: {
      name: { ru: 'Открыть диалог', en: 'Open Dialogue' },
    },
    hotKeyDialogLeft: {
      name: { ru: 'Покинуть диалог', en: 'Close Dialogue' },
    },
    hotKeyVisitorBlocked: {
      name: { ru: 'Заблокировать посетителя', en: 'Blacklist Customer' },
    },
    hotKeyDialogTransfer: {
      name: {
        ru: 'Передать диалог другому оператору',
        en: 'Transfer Dialogue',
      },
    },
    hotKeyDialogResend: {
      name: {
        ru: 'Отправить копию диалога по электронной почте',
        en: 'Send Dialogue to Email',
      },
    },
    hotKeyDialogPrev: {
      name: {
        ru: 'Перейти к предыдущему диалогу в списке',
        en: 'Go to Previous Dialog in the List',
      },
    },
    hotKeyDialogNext: {
      name: {
        ru: 'Перейти к предыдущему диалогу в списке',
        en: 'Go to Next Dialog in the List',
      },
    },
    fieldset: {
      general: {
        caption: { ru: 'Общие', en: 'General' },
      },
      sound: {
        caption: { ru: 'Звуки', en: 'Sounds' },
      },
      notification: {
        caption: { ru: 'Уведомления', en: 'Notifications' },
      },
      hotkeys: {
        caption: { ru: 'Горячие клавиши', en: 'Hotkeys' },
      },
    },
    togreet: {
      name: {
        ru: 'Не отображать окно приветствия',
        en: 'Do not display a greeting',
      },
    },
    default: {
      language: 'auto',
      timezone: 'UTC+05',
      visitorclear: true,
      dialogclear: false,
      currentinterrupt: false,
      noticesound: true,
      messagesound: true,
      appnotice: true,
      notice: false,
      noticeaccept: true,
      togreet: false,
      hotKeyDialogThink: 'KeyQ',
      hotKeyDialogOpen: 'KeyD',
      hotKeyDialogLeft: 'KeyL',
      hotKeyVisitorBlocked: 'KeyB',
      hotKeyDialogTransfer: 'KeyX',
      hotKeyDialogResend: 'KeyI',
      hotKeyDialogPrev: 'ArrowUp',
      hotKeyDialogNext: 'ArrowDown',
    },
  },
  Chanels: {
    fieldset: {
      general: {
        caption: { ru: 'Общие настройки', en: 'General options' },
      },
      email: {
        caption: { ru: 'Настройки электронной почты', en: 'Email options' },
      },
      notifications: {
        caption: { ru: 'Уведомления', en: 'Notifications' },
      },
      test: {
        caption: { ru: 'Проверка канала связи', en: 'Test the data line' },
      },
      addition: {
        caption: { ru: 'Дополнительные настройки', en: 'Additional settings' },
      },
      assign: {
        caption: { ru: 'Назначить операторов', en: 'Assign Agents' },
      },
    },
    detail: {
      new: {
        caption: {
          ru: 'Создание канала связи',
          en: 'Creating a new data line',
        },
        result: {
          success: {
            ru: 'Запись успешно создана',
            en: 'Record create successfully',
          },
          fail: {
            ru: 'Неизвестная ошибка',
            en: 'Unknown error',
          },
        },
      },
      update: {
        caption: { ru: 'Настройки канала связи', en: 'Data line settings' },
        result: {
          success: {
            ru: 'Запись успешно изменена',
            en: 'Record update successfully',
          },
          fail: {
            ru: 'Неизвестная ошибка',
            en: 'Unknown error',
          },
        },
      },
      remove: {
        caption: {
          ru: 'Удаление канала связи',
          en: 'Delete Data line',
        },
        body: {
          ru: 'Вместе с каналом будут удалены его настройки, журнал диалогов и статистика. Вы уверены, что хотите удалить канал',
          en: 'Together with the data line, its settings, dialogue history and statistics will be deleted. Are you sure you want to delete data line ',
        },
        result: {
          success: {
            ru: 'Запись успешно удалена',
            en: 'Record deleted successfully',
          },
          fail: {
            ru: 'Неизвестная ошибка',
            en: 'Unknown error',
          },
        },
      },
    },
    type: {
      name: 'type',
      caption: { ru: 'Тип канала связи', en: 'Data line type' },
      values: {
        WEB: {
          name: { ru: 'Мессенджер для сайта', en: 'Messenger for the site' },
          icon: 'gravity',
        },
        //"MAIL": {name: {"ru":"Электронная почта","en":"Email"}},
        //"VIBER": {name: {"ru":"Публичный аккаунт Viber","en":"Viber public account"}},
      },
    },
    name: {
      name: 'name',
      caption: { ru: 'Название', en: 'Name' },
      placeholder: { ru: 'Название канала связи', en: 'Data line name' },
    },
    url: {
      name: 'url',
      caption: { ru: 'Адрес ресурса', en: 'Resource Address' },
      placeholder: {
        ru: 'www.site.com или mail@domain.com',
        en: 'www.site.com or mail@domain.com',
      },
    },
    enabled: {
      name: 'enabled',
      caption: { ru: 'Канал включен', en: 'Enabled' },
    },
    comment: {
      name: 'Comment',
      caption: { ru: 'Комментарий', en: 'Comment' },
      placeholder: { ru: 'Ваш комментарий', en: 'Your comment' },
    },
    report: {
      name: 'report',
      caption: {
        ru: 'Отправлять копии диалогов после завершения',
        en: 'Send a copy of dialogues after end',
      },
    },
    offline: {
      name: 'offline',
      caption: {
        ru: 'Отправлять оффлайн-сообщения',
        en: 'Send offline messages',
      },
    },
    mail: {
      offline: {
        name: { ru: 'Отправлять по электронной почте', en: 'Send to email' },
        testmessage: { ru: 'Тестовое сообщение', en: 'Test message' },
        test: { ru: 'Тестовое сообщение отправлено', en: 'Test message sent' },
        option: {
          enabled: {
            caption: {
              ru: 'Отправлять по электронной почте',
              en: 'Send to email',
            },
          },
          report: {
            caption: {
              ru: 'Отправлять копии диалов после завершения',
              en: 'Send a copy of dialogues after end',
            },
          },
          email: {
            caption: { ru: 'Адрес электронной почты', en: 'Email address' },
          },
        },
      },
    },
    list: {
      icon: { name: 'icon', sortable: false, caption: { ru: '', en: '' } },
      name: {
        name: 'name',
        sortable: true,
        caption: { ru: 'Название', en: 'Title' },
      },
      url: { name: 'url', sortable: true, caption: { ru: 'URL', en: 'URL' } },
      type: {
        name: 'type',
        sortable: true,
        caption: { ru: 'Тип', en: 'Type' },
      },
      enabled: {
        name: 'enabled',
        sortable: true,
        caption: { ru: 'Включен', en: 'Enabled' },
      },
    },
  },
  Info: {
    start: {
      ru: 'Когда посетители напишут вам, их сообщения попадут во вкладку Чаты. Хотите посмотреть, как это будет? Зайдите на свой сайт и напишите себе в чат или отправьте себе сообщение с нашей тестовой страницы.',
      en: 'When visitors write to you, their messages will go to the Chats tab. Do you want to see how it will be? Go to your website and write yourself a chat or send yourself a message with our test page.',
    },
    testpage: { ru: 'Отправить себе сообщение', en: 'Send yourself a message' },
    schemas: {
      ru: 'Для просмотра схем выберите одину из них на левой панели',
      en: 'To view schemes, select one of them in the left pane',
    },
    equipments: {
      ru: 'Для просмотра информации об оборудовании выберите один из элементов на левой панели',
      en: 'To view information, select one of the items in the left panel',
    },
  },
  Payment: {
    create: { ru: 'Оплата счета', en: 'Bill payment' },
    order: { ru: 'Счет на оплату', en: 'License invoice' },
    method: {
      caption: { ru: 'Способ оплаты: ', en: 'Payment method: ' },
      bank: { ru: 'Банковкой картой', en: 'Bank card' },
      invoice: { ru: 'Счет на оплату', en: 'An invoice for payment' },
    },
  },
  Setup: {
    about: { ru: 'Установка приложения', en: 'Setup Application' },
    intro: {
      ru: 'Для того, чтобы принимать обращения клиентов с сайта вам необходимо установить следующий код на каждую страницу вашего сайта перед закрывающим тегом &lt;/body&gt;:',
      en: 'In order to receive customer requests from the site, you need to install the following code on each page of your site before the closing tag & lt; / body & gt ;:',
    },
    manual: { ru: 'Инструкции по установке', en: 'Installation Guide' },
    test: {
      ru: 'Когда посетители напишут вам, их сообщения попадут во вкладку Чаты. Хотите посмотреть, как это будет? Зайдите на свой сайт и напишите себе в чат или отправьте себе сообщение с нашей тестовой страницы.',
      en: 'When visitors write to you, their messages will go to the Chats tab. Want to see how it will be? Go to your site and write yourself a chat or send yourself a message with our test page.',
    },
    testlink: { ru: 'тестовой страницы', en: 'test page' },
    apppc: {
      ru: 'Скачайте наше приложение',
      en: 'Download our Application from PC',
    },
    appm: { ru: 'Мобильное приложение', en: 'Mobile Appliacation' },
    buffer: { ru: 'Скопировать в буфер обмена', en: 'Copy to clipboard' },
  },
  License: {
    types: {
      PROF: {
        caption: { ru: 'Профессональная версия', en: 'Professional version' },
      },
      FREE: {
        caption: {
          ru: 'Режим ограниченной функциональности',
          en: 'Reduced functionality mode',
        },
      },
      TRIAL: {
        caption: { ru: 'Пробная версия', en: 'Trial version' },
      },
    },
    create: { ru: 'Оформление подписки', en: 'Making a Subscription' },
    remove: {
      caption: { ru: 'Удаление заказа', en: 'Remove order' },
      body: {
        ru: 'Вы желаете удалить заказ #',
        en: 'You want to delete order #',
      },
    },
    about: { ru: 'Сведения о подписке', en: 'Subscription Information' },
    order: { ru: 'Оформить заказ', en: 'Order a Subscription' },
    empty: {
      ru: 'Нет действующих подписок. Режим ограниченной функциональности',
      en: 'No valid Subscription. Reduced functionality mode.',
    },
    base: {
      caption: { ru: 'Базовая ставка: ', en: 'Base rate: ' },
      default: 1200,
      currency: 'RUB',
    },
    topay: { ru: 'Оплатить', en: 'To pay' },
    captions: [
      { ru: 'Подписка', en: 'Type' },
      { ru: 'Операторов', en: 'Count' },
      { ru: 'Истекает', en: 'Expires at' },
      { ru: 'Период, мес.', en: 'Period, mo.' },
      { ru: 'Статус', en: 'Status' },
    ],
    status: [
      { ru: '-', en: '-' },
      { ru: 'Активная', en: 'Active' },
    ],
    type: {
      caption: { ru: 'Тип подписки: ', en: 'Type of Subscription: ' },
      values: {
        PROF: { name: { ru: 'Профессональная', en: 'Professional' } },
      },
      comment: { ru: 'Тип приобретаемой подписки', en: 'Type of Subscription' },
    },
    validity: {
      caption: { ru: 'Срок действия подписки: ', en: 'License period: ' },
      values: {
        12: {
          name: { ru: '1 год (Скидка 25%)', en: '1 year (Discount 25%)' },
          value: 0.25,
        },
        1: { name: { ru: '1 месяц', en: '1 month' }, value: 0 },
        6: {
          name: { ru: '6 месяцев (Скидка 10%)', en: '6 months (Discount 10%)' },
          value: 0.1,
        },
        24: {
          name: { ru: '2 года (Скидка 40%)', en: '2 years (Discount 40%)' },
          value: 0.4,
        },
      },
      default_value: 12,
      units: { ru: 'мес.', en: 'mo.' },
      comment: {
        ru: 'Период, на который оформляется подписка',
        en: 'Paid subscription period',
      },
    },
    num: {
      caption: { ru: 'Количество операторов: ', en: 'Number of operators: ' },
      min: 1,
      max: 99,
      step: 1,
      default: 1,
      comment: {
        ru: 'Такое количество сотрудников одновременно сможет общаться с клиентами',
        en: 'This number of employees will be able to communicate with customers at the same time',
      },
    },
    sum: {
      caption: { ru: 'Итого к оплате: ', en: 'Total to pay: ' },
    },
    promo: {
      caption: { ru: 'Промокод: ', en: 'Promo code: ' },
    },
    submit: { ru: 'Оформить заказ', en: 'Enroll' },
    features: {
      activeinvite: {
        intro: {
          ru: 'Функция "Автоматические действия" доступна в профессиональной версии',
          en: '"Trigers" feature in the professional version',
        },
      },
      widgetsetup: {
        intro: {
          ru: 'Настройки виджета для сайта доступны в профессиональной версии',
          en: '"Widget Settings" feature in the professional version',
        },
      },
      groups: {
        intro: {
          ru: 'Групповая работа доступна в профессиональной версии',
          en: 'Group work with clients feature in the professional version',
        },
      },
      filesend: {
        intro: {
          ru: 'Отправка файлов доступна в профессиональной версии',
          en: 'Sending files feature in the professional version',
        },
      },
      begin: {
        intro: {
          ru: 'Функция "Начать диалог" доступа в профессиональной версии',
          en: 'Begin a dialogue  feature in the professional version',
        },
      },
      visitormonitoring: {
        intro: {
          ru: 'Функция "Наблюдение за посетителями сайта" доступна в профессиональной версии',
          en: 'Visitor Monitoring feature in the professional version',
        },
      },
      think: {
        intro: {
          ru: 'Функция "Быстрые фразы" доступна в профессиональной версии',
          en: 'Canned responses with an automatic helper feature in the professional version',
        },
      },
      сontinue: {
        intro: {
          ru: 'Функция "Продолжить диалог" доступна в профессиональной версии',
          en: 'The "Continue Conversation" feature is available in the professional version',
        },
        caption: {
          ru: 'Режим ограниченной функциональности',
          en: 'Reduced functionality mode',
        },
      },
    },
  },
  Affiliate: {
    tabs: {
      general: { ru: 'Участие', en: 'Participation' },
      customers: { ru: 'Пользователи', en: 'Customers' },
    },
    customers: {
      list: {
        date: {
          name: 'date',
          sortable: true,
          caption: { ru: 'Дата', en: 'Date' },
        },
        name: {
          name: 'name',
          sortable: true,
          caption: { ru: 'Наименование', en: 'Name' },
        },
        user: {
          name: 'user',
          sortable: true,
          caption: { ru: 'Почта', en: 'Mail' },
        },
        license: {
          name: 'license',
          sortable: true,
          caption: { ru: 'Лицензия', en: 'License' },
        },
        expiry: {
          name: 'expiry',
          sortable: true,
          caption: { ru: 'Срок', en: 'Expiry' },
        },
        cost: {
          name: 'cost',
          sortable: true,
          caption: { ru: 'Стоимость', en: 'Cost' },
        },
        manager: {
          name: 'manager',
          sortable: true,
          caption: { ru: 'Менеджер', en: 'Manager' },
        },
      },
    },
    caption: { ru: 'Партнерская программа', en: 'Affiliate Program' },
    intro: {
      ru: 'Партнерская программа <b>Gravity Affiliate</b>. Получайте до 40% от платежей клиентов за подписку Gravity Professional. Зарабатывайте на каждом привлеченном клиенте.',
      en: '<b>Gravity Affiliate Program</b>. Earn up to 40% on customer payments for a Professional subscription. Earn on every attracted client.',
    },
    manual: {
      ru: 'Используйте реферальную ссылку для привлечения клиентов или разместите готовый баннер на своем сайте',
      en: 'Use a referral link to attract customers or place a ready-made banner on your site',
    },
    test: {
      ru: 'Когда посетители напишут вам, их сообщения попадут во вкладку Чаты. Хотите посмотреть, как это будет? Зайдите на свой сайт и напишите себе в чат или отправьте себе сообщение с нашей тестовой страницы.',
      en: 'When visitors write to you, their messages will go to the Chats tab. Want to see how it will be? Go to your site and write yourself a chat or send yourself a message with our test page.',
    },
    referralLink: {
      ru: 'Ваша реферальная ссылка на страницу регистрации',
      en: 'Your referral link to the signup page',
    },
    terms: { ru: 'Условия программы', en: 'Terms of Program' },
    buffer: { ru: 'Скопировать в буфер обмена', en: 'Copy to clipboard' },
    agrement: {
      caption: { ru: 'Статус договора', en: 'Agreement status' },
      default_value: { ru: 'Требуется заключение', en: 'Сontract is required' },
    },
    interest: {
      caption: { ru: 'Текущая процентная ставка', en: 'Current interest rate' },
      default_value: '20%',
    },
    amount: {
      caption: {
        ru: 'Текущий баланс партнера',
        en: "Partner's current amount",
      },
      default_value: '0 &#8381',
    },
    available: {
      caption: { ru: 'Доступно к выплате', en: 'Available for payment' },
      default_value: '0 &#8381',
    },
  },
  ObjectDetail: {
    tabs: {
      measure: { ru: 'Измерения', en: 'Measurements' },
      control: { ru: 'Управление', en: 'Control' },
      maintenance: { ru: 'ТОиР', en: 'MRO' },
      events: { ru: 'События', en: 'Events' },
      temp: { ru: 'Температуры', en: 'Temperatures' },
      setting: { ru: 'Настройки', en: 'Settings' },
    },
  },
  Update: {
    captions: {
      get: { ru: 'Приложения для устройств', en: 'Applications for devices' },
      check: { ru: 'Проверить наличие обновлений', en: 'Check for updates' },
      update: { ru: 'Обновление приложения', en: 'Application update' },
    },
    messages: {
      current: { ru: 'Текущая версия', en: 'Current version' },
      latest: { ru: 'Последняя версия', en: 'Latest version' },
      compatible: {
        ru: 'Минимальная совместимая версия',
        en: 'Сompatible version',
      },
      incompatible: {
        ru: 'Вы используете несовместимую версию приложения',
        en: 'You are using an incompatible version of the application',
      },
      islatest: {
        ru: 'Вы используете последнюю версию приложения. Доступных обновлений в настоящее время нет',
        en: 'You are using the latest version of the application. There are currently no updates available',
      },
      available: {
        ru: 'Для текущей версии приложения доступны обновления',
        en: 'App updates available',
      },
      update: {
        ru: 'Загрузить последнюю версию приложения',
        en: 'Download the latest version',
      },
      exitAndUpdate: {
        ru: 'Загрузка обновлений завершена. Для переустановки приложения запустите установочный файл из папки Загрузки',
        en: 'Download of updates completed. Now the application will be closed and then reinstalled',
      },
      errorUpdate: {
        ru: 'Загрузка обновлений завершилась с ошибкой. Попробуйте скачать и установить обновление самостоятельно',
        en: 'Updates download failed. Try to download and install the update yourself',
      },
    },
  },
  Upgrade: {
    captions: {
      upgrade: { ru: 'Messenger Upgrade.', en: 'Messenger Upgrade.' },
    },
    messages: {
      trial: {
        ru: 'Пробный период подписки на профессиональную версию истекает через %i %s',
        en: 'Trial period for Professional subscription expires in %i %s',
      },
      renew: {
        ru: 'Через %i %s у вас больше не будет доступа к преимуществам Профессиональной версии',
        en: 'In %i %s, you will no longer have access to Professional subscription.',
      },
      reduce: {
        ru: 'Режим ограниченной функциональности. Используйте преимущества Профессиональной версии.',
        en: 'Reduced functionality mode. Take advantage of the Professional Edition',
      },
      pay: {
        ru: 'Вы не завершили оформление подписки на Профессиональую версию программы.',
        en: 'You have not completed your subscription to the Professional version of the program.',
      },
      success: {
        ru: 'Благодарим. Вы оформили подписку на Профессиональую версию программы.',
        en: 'Thank you. You have subscribed to the Professional version of the program.',
      },
    },
    buttons: {
      renew: { ru: 'Продлить сейчас', en: 'Renew now' },
      enroll: { ru: 'Оформить сейчас', en: 'Enroll now' },
      pay: { ru: 'Оплатить сейчас', en: 'Pay now' },
      management: { ru: 'История заказов', en: 'Orders management' },
      orders: { ru: 'Список заказов', en: 'Orders list' },
      close: { ru: 'x', en: 'x' },
    },
  },
  Buffer: {
    caption: { ru: 'Буфер обмена', en: 'Сlipboard' },
    message: {
      copysuccess: {
        ru: 'Текст скопирован в буфер обмена',
        en: 'Text copied to clipboard',
      },
      copyerr: {
        ru: 'Ошибка копрования в буфер обмена',
        en: 'Copy to clipboard error',
      },
    },
  },
  Connection: {
    error: {
      caption: { ru: 'Ошибка соединения', en: 'Connection error' },
      body: {
        ru: 'Соединение с сервером отсутсвует',
        en: 'No connection to server',
      },
    },
  },
  UIPreferences: {
    default: {
      dialogRightProfileShow: true,
    },
  },
  Schemes: {
    create: {
      caption: { ru: 'Новая схема', en: 'New Schema' },
    },
    remove: {
      caption: { ru: 'Удаление схемы', en: 'Remove Schema' },
      body: {
        ru: "Вы хотите удалить узел '%s' и все его дочерние элементы",
        en: "You want remove node '%s' and all its children",
      },
    },
    profile: {
      caption: { ru: 'Профиль схемы', en: "Schema's Profile" },
    },
    modelEditor: {
      caption: { ru: 'Редактор схем', en: 'Schemes Editor' },
    },
    listItem: {
      icon: 'data:image/png;base64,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',
      popupmenu: {
        items: {
          0: {
            index: 1,
            type: 'item',
            name: 'addItem',
            caption: { ru: 'Новая схема', en: 'New Scheme' },
            enabled: true,
          },
          1: {
            index: 2,
            type: 'item',
            name: 'edit',
            caption: { ru: 'Редактировать', en: 'Edit' },
            enabled: true,
          },
          2: {
            index: 3,
            type: 'item',
            name: 'rename',
            caption: { ru: 'Переименовать', en: 'Rename' },
            enabled: true,
          },
          3: { index: -1, type: 'selector' },
          //4: {index: 4, type: "item", name: "move",		caption: {"ru": "Переместить", "en": "Move"},			enabled: true},
          4: {
            index: 4,
            type: 'item',
            name: 'remove',
            caption: { ru: 'Удалить', en: 'Remove' },
            enabled: true,
          },
        },
        mode: {
          normal: [0, 1, 2, 3, 4, 5],
        },
      },
    },
    listSection: {
      icon: 'data:image/png;base64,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',
      popupmenu: {
        items: {
          0: {
            index: 1,
            type: 'item',
            name: 'addItem',
            caption: { ru: 'Новая схема', en: 'New Scheme' },
            enabled: true,
          },
          1: {
            index: 2,
            type: 'item',
            name: 'edit',
            caption: { ru: 'Редактировать', en: 'Edit' },
            enabled: true,
          },
          2: {
            index: 3,
            type: 'item',
            name: 'rename',
            caption: { ru: 'Переименовать', en: 'Rename' },
            enabled: true,
          },
          3: { index: -1, type: 'selector' },
          //4: {index: 4, type: "item", name: "move",		caption: {"ru": "Переместить", "en": "Move"},			enabled: true},
          4: {
            index: 4,
            type: 'item',
            name: 'remove',
            caption: { ru: 'Удалить', en: 'Remove' },
            enabled: true,
          },
        },
        mode: {
          normal: [0, 1, 2, 3, 4, 5],
        },
      },
    },
  },
  SchemeProxy: {
    caption: { en: 'Data Proxy', ru: 'Дата Прокси' },
    settings: {
      fieldsets: {
        incoming: {
          caption: { en: 'Incoming', ru: 'Входящие' },
          grid: {
            node: {
              name: 'node',
              sortable: true,
              caption: { ru: 'Элемент', en: 'Node' },
              type: 'cell',
            },
            parameter: {
              name: 'option',
              sortable: false,
              caption: { ru: 'Свойство', en: 'Option' },
              type: 'cell',
            },
            type: {
              name: 'type',
              sortable: true,
              caption: { ru: 'Тип', en: 'Type' },
              type: 'cell',
            },
            parameterId: {
              name: 'parameter',
              sortable: true,
              caption: { ru: 'Параметр', en: 'Parameter' },
              type: 'picker',
            },
          },
        },
        outgoing: {
          caption: { en: 'Outgoing', ru: 'Исходящие' },
          grid: {
            node: {
              name: 'node',
              sortable: true,
              caption: { ru: 'Элемент', en: 'Node' },
              type: 'cell',
            },
            type: {
              name: 'type',
              sortable: true,
              caption: { ru: 'Тип', en: 'Type' },
              type: 'cell',
            },
            parameterId: {
              name: 'parameter',
              sortable: true,
              caption: { ru: 'Параметр', en: 'Parameter' },
              type: 'picker',
            },
            value: {
              name: 'value',
              sortable: false,
              caption: { ru: 'Значение', en: 'Value' },
              type: 'input',
            },
          },
        },
      },
    },
  },
  FeedBack: {
    caption: { ru: 'Обратная связь', en: 'Feed Back' },
  },
  Equipment: {
    filter: {
      period: {
        name: { ru: 'Период', en: 'Period' },
        values: {
          all: { name: { ru: 'За все время', en: 'All time' } },
          custom: { name: { ru: 'Произвольный', en: 'Custom' } },
          day: { name: { ru: 'За сегодня', en: 'Today' } },
          week: { name: { ru: 'За неделю', en: 'This week' } },
          month: { name: { ru: 'За месяц', en: 'Month' } },
          year: { name: { ru: 'За год', en: 'Year' } },
        },
        default_value: 'all',
      },
      models: {
        name: { ru: 'Модели', en: 'Models' },
        values: {
          all: { name: { ru: 'Все модели', en: 'All models' } },
        },
        default_value: 'all',
      },
      clear: { name: { ru: 'Очистить фильтр', en: 'Reset filter' } },
    },
    link: {
      ru: 'Связь с оборудованием прервалась',
      en: 'Communication with the equipment was interrupted',
    },
    list: {
      owned: {
        name: 'permission',
        sortable: true,
        caption: { ru: 'Инд.', en: 'Ind' },
      },
      id: { name: 'id', sortable: true, caption: { ru: '#', en: '#' } },
      uin: {
        name: 'uin',
        sortable: true,
        caption: { ru: 'Серийный номер (UIN)', en: 'Serial number' },
      },
      date: {
        name: 'date_made',
        sortable: true,
        caption: { ru: 'Дата', en: 'Date' },
      },
      model: {
        name: 'model_name',
        sortable: true,
        caption: { ru: 'Модель', en: 'Model' },
      },
      kind: {
        name: 'kind',
        sortable: true,
        caption: { ru: 'Тип', en: 'Kind' },
      },
      errors: {
        name: 'errors',
        sortable: true,
        caption: { ru: 'Ошибки', en: 'Errors' },
      },
    },
    modals: {
      location: {
        caption: { ru: 'Расположение', en: 'Location' },
      },
      remove: {
        caption: { ru: 'Удаление оборудования', en: 'Delete equipment' },
        body: {
          ru: 'Удалить оборудование № %d?',
          en: 'Delete equipment # %d?',
        },
        done: {
          ru: 'Оборудование успешно удалено',
          en: 'Equipment deleted successfully',
        },
      },
      block: {
        caption: { ru: 'Блокирование оборудования', en: 'Blocking equipment' },
        body: {
          ru: 'Заблокировать оборудование № %d?',
          en: 'Block equipment # %d?',
        },
        done: {
          ru: 'Оборудование успешно заблокировано',
          en: 'Equipment blocked successfully',
        },
      },
      unblock: {
        caption: {
          ru: 'Разблокирование оборудования',
          en: 'Unblocking equipment',
        },
        body: {
          ru: 'Разблокировать оборудование № %d?',
          en: 'Unblock equipment # %d?',
        },
        done: {
          ru: 'Оборудование успешно разблокировано',
          en: 'Equipment unblocked successfully',
        },
      },
      add: {
        caption: { ru: 'Добавить новое оборудование', en: 'Add new equipment' },
        error: {
          ru: 'Ошибка добавления оборудования',
          en: 'Equipment adding error',
        },
        direction: {
          ru: 'Введите серийный номер и нажмите кнопку Далее',
          en: 'Please enter the serial number and click Next',
        },
        exist: {
          ru: 'Оборудование с таким серийным номером уже существует',
          en: 'A equipment with the same serial number already exists',
        },
        notconnection: {
          ru: 'Сетевое соединение с оборудованием не установлено. Проверьте сетевое соединение на оборудованием',
          en: 'The equipment has not been connected. Check the network connection on the equipment',
        },
        emptyUin: {
          ru: 'Нобходимо указать серийный номер',
          en: 'Serial number (UIN) is required',
        },
        default_name: { ru: 'Помещение', en: 'Room' },
        fieldset01: {
          ru: 'Введите серийный номер',
          en: 'Enter the serial number',
        },
        fieldset02: { ru: 'Сведения', en: 'Information' },
        fieldset03: {
          ru: 'Дополнительные настройки',
          en: 'Additional settings',
        },
      },
      edit: {
        caption: { ru: 'Редактирование', en: 'Edit' },
      },
      paired: {
        caption: { ru: 'Сопряжение датчиков', en: 'Paired sensors' },
      },
      permissions: {
        caption: { ru: 'Разрешения', en: 'Permissions' },
      },
    },
    item: {
      default: { ru: 'Оборудование', en: 'Equipments' },
      icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAC6UlEQVR4nO1VTWgTQRQeVHoQ1Ls9eY3X5ODdgkWE9hBBkYIXUaQ/mUkMmQm82TQmE2ubpCpNr4IWvIo9KSQgevSiZ0vb1IMoiQjmIiNvTZoYGzebbLNZyQcfYR/z3vu+N/uyhIzwH8L3Xo/5S5VMoFjZCxQrZX+pqjBGvAJ/qaoCpapuJcaIVxDAyf9loPKJeAWBYqV8gIFd4ulXqFhNe2YZfWZeVZ3b3NZIe3kV55a/32W8Occ0clD9HF9GJqRGurb8gT6XsQcDZUeXv99ltGvA7/Ty97qMvRrw9dnPsWXs1UC//RwXMui8jhgZcPsGqIBvWDASyZw4bCGzACfNPC6rtoX+Q8hbLEqFvHLYBsIxuPq7F7whTiHEYaZe9CuNGROHZYDGjAnsgTmhGFwjTiEYfHaUCrnREESFfMdikoV4crxfAyGeHMdaZs1m/ScAcIQ4CQA4xuIyxLj8vN+Iy5+Uy1dMyOvRqDrVrQE8izlMwEus0TiHtcMcFrCXo+LbjIwxblyiHB5TAd/3mwuoMS6fU2EE8Uy7AbzFsIDznfJCHGYA4DgZJBqTxFtom+QXxqHQfIaCGevy5lxBBOA0jct5KuB1c7p/kgr5gQmQTCyeIcOMhXjiLBWQagqHFMaI18Cc/qIOGiMDbmM+GtdI4lXcplGNJF7FjVmqkQNtqlbXL6p8YTeTL+ihYm5tR62uT1oawIOui80fTJUvbFsbqB/u9DV1i5m6LutXKLemka3Jc3eEvrUQNn/tNu6Uazeu6rosDaRXHmlka8HLG5t6eqtm/s5HuzfRKddunAlpakJaGkgtP9TIRiJOY2qrpqf2tJ7++MN87tZAp1y7cSakqQlpaeDu/Qca2T5FLBx8+qKnG2jPtRtnQpqakJYGkkurGtkqBAvhNOyIt8q1G0/WdVkaWLyX10i3/3VYGxu6LA0kMtmdRCanh5GGyll/BwyVnTTSKzuGyupholTZbUgtX7A0MMIIIxBP4Rf1P+xEQQYxmAAAAABJRU5ErkJggg==',
    },
    detail: {
      caption: { ru: 'Оборудование', en: 'Equipments' },
      tabs: {
        overview: { ru: 'Обзор', en: 'Overview' },
        options: { ru: 'Свойства', en: 'Options' },
        certificates: { ru: 'Серификаты', en: 'Сertificates' },
        events: { ru: 'События', en: 'Events' },
        owner: { ru: 'Разрешения', en: 'Permissions' },
      },
    },
    options: {
      name: {
        name: 'name',
        type: 'text',
        caption: { ru: 'Название', en: 'Name' },
        units: { ru: '', en: '' },
        default_value: '-',
      },
      location: {
        name: 'location',
        type: 'link',
        caption: { ru: 'Локация', en: 'Location' },
        units: { ru: '', en: '' },
        default_value: '',
      },
      description: {
        name: 'description',
        type: 'text',
        caption: { ru: 'Описание', en: 'Description' },
        units: { ru: '', en: '' },
        default_value: '',
      },
      model_name: {
        name: 'model_name',
        type: 'text',
        caption: { ru: 'Модель', en: 'Model' },
        units: { ru: '', en: '' },
      },
      docs: {
        name: 'docs',
        type: 'link',
        caption: { ru: 'Иструкция', en: 'Manual' },
        units: { ru: '', en: '' },
      },
      uin: {
        name: 'uin',
        type: 'text',
        caption: { ru: 'Серийный номер', en: 'UIN' },
        units: { ru: '', en: '' },
      },
      kind: {
        name: 'kind',
        type: 'text',
        caption: { ru: 'Тип модели', en: 'Kind of Model' },
        units: { ru: '', en: '' },
      },
      is_portable: {
        name: 'is_portable',
        type: 'text',
        caption: { ru: 'Моильное', en: 'Portable' },
        units: { ru: '', en: '' },
      },
      date_made: {
        name: 'date_made',
        type: 'text',
        caption: { ru: 'Произведен', en: 'Data made' },
        units: { ru: '', en: '' },
      },
      date_distrib: {
        name: 'date_distrib',
        type: 'text',
        caption: { ru: 'Продан', en: 'Date of sale' },
        units: { ru: '', en: '' },
      },
    },
    indication: {
      error: { ru: 'Ошибка в работе', en: 'Equipment error' },
      connected: { ru: 'Связь установлена', en: 'Is connected' },
      rotate: { ru: 'Обследование', en: 'Session' },
      owned: { ru: 'Активирован', en: 'Owned' },
      paired: { ru: 'Сопряжен', en: 'Paired' },
      blocked: { ru: 'Блокирован', en: 'Blocked' },
      schedule: { ru: 'Запланированные действия', en: 'Schedule' },
    },
    result: {
      empty: {
        ru: 'Когда Вы добавите оборудование, они будут отображаться в этом окне',
        en: 'When you add equipments, they will be displayed in this window',
      },
    },
    popupmenu: {
      items: {
        0: {
          index: 0,
          type: 'item',
          name: 'detail',
          caption: { ru: 'Просмотр', en: 'Detail' },
          enabled: true,
        },
        1: {
          index: 1,
          type: 'item',
          name: 'qrcode',
          caption: { ru: 'QR Code', en: 'QR Code' },
          enabled: true,
        },
        2: { index: -1, type: 'selector' },
        3: {
          index: 2,
          type: 'item',
          name: 'block',
          caption: { ru: 'Блокировать', en: 'Block' },
          enabled: true,
        },
        4: {
          index: 3,
          type: 'item',
          name: 'unblock',
          caption: { ru: 'Разблокировать', en: 'Unblock' },
          enabled: false,
        },
        5: { index: -1, type: 'selector' },
        6: {
          index: 4,
          type: 'item',
          name: 'delete',
          caption: { ru: 'Удалить', en: 'Delete' },
          enabled: true,
        },
      },
    },
    events: {
      onChangeState: {
        caption: { ru: 'Изменилось состояние', en: 'Change State' },
      },
      onChangeOptions: {
        caption: { ru: 'Настройки изменены', en: 'Change Options' },
      },
      onError: {
        caption: {
          ru: 'Оборудование работает с ошибкой',
          en: 'The equipment is malfunctioning',
        },
      },
      unSubscribed: {
        caption: {
          ru: 'Установлена связь',
          en: 'The connection has been lost',
        },
      },
      onSubscribe: {
        caption: { ru: 'Установлена связь', en: 'Has been connected' },
      },
    },
  },
  Sensor: {
    filter: {
      period: {
        name: { ru: 'Период', en: 'Period' },
        values: {
          all: { name: { ru: 'За все время', en: 'All time' } },
          custom: { name: { ru: 'Произвольный', en: 'Custom' } },
          day: { name: { ru: 'За сегодня', en: 'Today' } },
          week: { name: { ru: 'За неделю', en: 'This week' } },
          month: { name: { ru: 'За месяц', en: 'Month' } },
          year: { name: { ru: 'За год', en: 'Year' } },
        },
        default_value: 'all',
      },
      clear: { name: { ru: 'Очистить фильтр', en: 'Reset filter' } },
    },
    link: {
      ru: 'Связь прервалась',
      en: 'Communication was interrupted',
    },
    list: {
      owned: {
        name: 'owner',
        sortable: true,
        caption: { ru: 'Инд.', en: 'Ind' },
      },
      id: { name: 'id', sortable: true, caption: { ru: 'UIN', en: 'Serial' } },
      date: {
        name: 'made',
        sortable: true,
        caption: { ru: 'Дата', en: 'Date' },
      },
      num: { name: 'num', sortable: true, caption: { ru: '№', en: '#' } },
      address: {
        name: 'address',
        sortable: true,
        caption: { ru: 'Mac адрес', en: 'Mac address' },
      },
      name: {
        name: 'name',
        sortable: true,
        caption: { ru: 'Наименование', en: 'Name' },
      },
      firmware: {
        name: 'firmware',
        sortable: true,
        caption: { ru: 'Версия ПО', en: 'Firmware' },
      },
      manufacturer: {
        name: 'manufacturer',
        sortable: true,
        caption: { ru: 'Производитель', en: 'Vendor' },
      },
      errors: {
        name: 'errors',
        sortable: false,
        caption: { ru: 'Ошибки', en: 'Errors' },
      },
    },
    modals: {
      location: {
        caption: { ru: 'Расположение', en: 'Location' },
      },
      remove: {
        caption: { ru: 'Удаление датчика', en: 'Delete sensor' },
        body: { ru: 'Удалить датчик № %d?', en: 'Delete sensor # %d?' },
        done: {
          ru: 'Датчик успешно удален',
          en: 'Sensor deleted successfully',
        },
      },
      add: {
        caption: { ru: 'Добавить новый датчик', en: 'Add new sensor' },
        error: { ru: 'Ошибка добавления', en: 'Adding error' },
        direction: {
          ru: 'Введите MAC адрес и нажмите кнопку Далее',
          en: 'Please enter the MAC address and click Next',
        },
        direction_id: {
          ru: 'Идентификатор датчика рассчитывается автоматически',
          en: 'ID is calculated automatically',
        },
        exist: {
          ru: 'Датчик с таким MAC адресом уже существует',
          en: 'A sensor with the same MAC address already exists',
        },
        notconnection: {
          ru: 'Сетевое соединение с датчиком не установлено. Проверьте сетевое соединение ',
          en: 'The sensor has not been connected. Check the network connection on the sensor',
        },
        emptyUin: {
          ru: 'Нобходимо указать MAC адрес',
          en: 'MAC address (MAC) is required',
        },
        default_name: { ru: 'Организация', en: 'Unit' },
        fieldset01: { ru: 'Введите MAC-адрес', en: 'Enter the MAC address' },
        fieldset02: { ru: 'Сведения о датчике', en: 'Sensor Detail' },
        fieldset03: {
          ru: 'Дополнительные настройки',
          en: 'Additional settings',
        },
      },
      edit: {
        caption: { ru: 'Редактирование', en: 'Edit' },
      },
    },
    item: {
      default: { ru: 'Датчик', en: 'Sensor' },
      icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEZklEQVR4nO2Z209UVxTG57HUv6BvVf+KphhEXhCShqmXURAQTdOo9MaApZ1BQawiijIwwDDM3UEG7A3ad5NimzZt2jRpwovXmaMUQQUKozLqZ9aevWBuKJFTdzCzk+9hZScn37fOb60TGIMhe7Ine17v4x36sdgbGta8oWF4Br6H+8J3cPd/C1fwG/QFv4bz/EX0Bobg8A/C4QuhxzuAbs8FdLn7YXcHYXedR2dfAB1OP2y9PrR29ONAzSh27/sbu6r+gmnvn9hZ+Qd2VvyOHeW/YfueX7Ftzy94v/RypKR0dOuqA/gGRyK+wRHoFaDd4cUpW/DFAcp+hrF0NLzqAP6hH0ABAgACTwG/lO9JXF7SY8DDigHuGOBaAPoWAOcjoPcR4HgI9DyACHCux7PSANAvwArMuxPMOxcSjD8Euh8AXSoD+Mn8E2BDQMPGgCaMk7gWxmPxmsTm1x0bw7qmMXRFAXs0PYDZoqG+cTxJZktY/wDc9bf6wkLcda4ZGa4dsuuG+n+EOqNAx3x6gPoU86z/JQB1PDEAdZ1rRoZrRoYDkHnbnMIAXokMG2RkuGZkuGZkOED7HHDuP4UBPC9AhgeVa0aGA5D5s0oDxOLI0MCSeD1u8GtCApnoUs3I0ACT2maBM7PpAWqtkVczxM/b7Wyeuy5Yl8hQ19n86RmFa9QlzWfa7cR653wG87PS/AzQOgOcmlYYwMnIBJKRWZ+CzJspyNA9qeU+cPJeeoDcLSG8szmYpHe3DOgfIHXLiK5Hl2ruOg8tdZ2Q4fsT94Cv7ioM0JO6ZSQyXDMyHKB1Oo4M3x+/CzRPKUSoWyLDhmz0VZ1bqhkZDsDI8P2xKaBpUuEbsC+DDNc8qByAkeH7xkng6B2FATolMrznyXxbwpASMi3T8SEmETLUdbp726fhyATQMKEQIdv88rudWCdkuOvN0jx3nYxb/wW+HFf4BtpTzSfs9pPSPA8qsd54BzgizVuk+frbCgOczYTM/XRkcprGkNM4JpChrueUupBT5hLmD99SiFCb7DoPJSPDQ8vIcM3IGErsQmS+VlP4Bk5LZBI/TNR1NszIcM3IcIDaCFATURigVSKT+GGirrNhRoZrRoYD1ISBT28qRKhFIrP4YZpcBhlZH9biyHAAMv/xDYUBTkhkeIgFMhMQA0tiZLgWyISBN8pcQmS++rrCAM0SmSa52xkZyzjwxW0sIlOnAWZpnrr+yQ3go+vAoWvAgWvpATbnFyIvLy9J+fmF+gcQu30y827//BYWkSHzn0nz3HVh/irw4ZX0AMXFxRml/x/1Ov5rMQkhUyVMJlOKKtZQgL2vaAZeiwDGbTuQm5v7UnqvxKg+QEFBwaqkPEBRUdGqpDxA1f4PYDQaX0qVVfvUB/CsxSH2rfWfmHwXR7Z6Q8MRfX/ku7ySAGHjrp8KDXqd7bsrkKzyS/o9u/xS6vMNep+DZuvUoVorSAfNllh1XcMmvZ5dXdewiZ659HzrlF7Pzp7sMTz/PAP6sW8tJA1NHwAAAABJRU5ErkJggg==',
    },
    detail: {
      caption: { ru: 'Датчик детально', en: 'Sensor detail' },
      tabs: {
        overview: { ru: 'Основное', en: 'Overview' },
        options: { ru: 'Дополнительно', en: 'Options' },
        parameters: { ru: 'Параметры', en: 'Parameters' },
        events: { ru: 'События', en: 'Events' },
        link: { ru: 'Сопряжения', en: 'Pairing' },
      },
    },
    specification: {
      id: {
        name: 'id',
        type: 'text',
        caption: { ru: 'Серийный номер', en: 'Serial ID' },
        units: { ru: '', en: '' },
      },
      name: {
        name: 'name',
        type: 'text',
        caption: { ru: 'Название', en: 'Name' },
        units: { ru: '', en: '' },
      },
      num: {
        name: 'num',
        type: 'text',
        caption: { ru: '№', en: '#' },
        units: { ru: '', en: '' },
      },
      address: {
        name: 'address',
        type: 'text',
        caption: { ru: 'MAC адрес', en: 'MAC address' },
        units: { ru: '', en: '' },
      },
      apikey: {
        name: 'apikey',
        type: 'text',
        caption: { ru: 'Ключ API', en: 'API Key' },
        units: { ru: '', en: '' },
      },
      manufacturer: {
        name: 'manufacturer',
        type: 'text',
        caption: { ru: 'Производитель', en: 'Vendor' },
        units: { ru: '', en: '' },
      },
      firmware: {
        name: 'firmware',
        type: 'text',
        caption: { ru: 'Версия ПО', en: 'Firmware' },
        units: { ru: '', en: '' },
      },
      date_made: {
        name: 'date_made',
        type: 'text',
        caption: { ru: 'Произведен', en: 'Data made' },
        units: { ru: '', en: '' },
      },
      date_distrib: {
        name: 'date_distrib',
        type: 'text',
        caption: { ru: 'Продан', en: 'Date of sale' },
        units: { ru: '', en: '' },
      },
    },
    options: {
      num: {
        name: 'num',
        type: 'text',
        caption: { ru: '№', en: '#' },
        units: { ru: '', en: '' },
      },
      name: {
        name: 'name',
        type: 'text',
        caption: { ru: 'Название', en: 'Name' },
        units: { ru: '', en: '' },
      },
      manufacturer: {
        name: 'manufacturer',
        type: 'text',
        caption: { ru: 'Производитель', en: 'Vendor' },
        units: { ru: '', en: '' },
      },
      firmware: {
        name: 'firmware',
        type: 'text',
        caption: { ru: 'Версия ПО', en: 'Firmware' },
        units: { ru: '', en: '' },
      },
    },
    indication: {
      schedule: { ru: 'Назначен запуск', en: 'Launch scheduled' },
      error: { ru: 'Ошибка в работе', en: 'Equipment error' },
      connected: { ru: 'Связь установлена', en: 'Equipment is connected' },
      owned: { ru: 'Активирован', en: 'Owned' },
      blocked: { ru: 'Блокирован', en: 'Blocked' },
    },
    popupmenu: {
      items: {
        0: {
          index: 0,
          type: 'item',
          name: 'detail',
          caption: { ru: 'Просмотр', en: 'Detail' },
          enabled: true,
        },
        1: {
          index: 1,
          type: 'item',
          name: 'qrcode',
          caption: { ru: 'QR Code', en: 'QR Code' },
          enabled: true,
        },
        2: { index: -1, type: 'selector' },
        3: {
          index: 2,
          type: 'item',
          name: 'delete',
          caption: { ru: 'Удалить', en: 'Delete' },
          enabled: true,
        },
      },
    },
    events: {
      onChangeState: {
        caption: { ru: 'Изменилось состояние', en: 'Change State' },
      },
      onChangeOptions: {
        caption: { ru: 'Настройки изменены', en: 'Change Options' },
      },
      onError: {
        caption: {
          ru: 'Оборудование работает с ошибкой',
          en: 'The equipment is malfunctioning',
        },
      },
      unSubscribed: {
        caption: {
          ru: 'Связь потеряна',
          en: 'The equipment connection has been lost',
        },
      },
      onSubscribe: {
        caption: {
          ru: 'Установлена связь',
          en: 'The equipment has been connected',
        },
      },
    },
  },
  EventsLog: {
    list: {
      time: {
        name: 'time',
        sortable: true,
        caption: { ru: 'Время', en: 'Time' },
      },
      level: {
        name: 'level',
        sortable: true,
        caption: { ru: 'Уровень', en: 'Level' },
      },
      type: {
        name: 'type',
        sortable: true,
        caption: { ru: 'Тип', en: 'Type' },
      },
      source: {
        name: 'source',
        sortable: true,
        caption: { ru: 'Источник', en: 'Source' },
      },
    },
    types: {
      'equipment.onChangeState': {
        name: 'state',
        visible: false,
        caption: { ru: 'Изменилось состояние', en: 'Change State' },
      },
      'equipment.onLaunch': {
        name: 'launch',
        visible: true,
        caption: { ru: 'Запуск', en: 'Launch' },
      },
      'equipment.onStart': {
        name: 'start',
        visible: true,
        caption: { ru: 'Работа', en: 'Start' },
      },
      'equipment.onStop': {
        name: 'stop',
        visible: true,
        caption: { ru: 'Стоп', en: 'Stop' },
      },
      'equipment.onChangeOptions': {
        name: 'options',
        visible: true,
        caption: { ru: 'Настройки изменены', en: 'Change Options' },
      },
      'equipment.onError': {
        name: 'error',
        visible: true,
        caption: { ru: 'Ошибка', en: 'Error' },
      },
      'equipment.unSubscribed': {
        name: 'unsubscribe',
        visible: true,
        caption: { ru: 'Связь утеряна', en: 'Connection lost' },
      },
      'equipment.onSubscribe': {
        name: 'subscribe',
        visible: true,
        caption: { ru: 'Связь установлена', en: 'Connection' },
      },
      'equipment.changeOptions': {
        name: 'options',
        visible: true,
        caption: { ru: 'Изменены настройки', en: 'Change Options' },
      },
    },
    source: {
      device: {
        name: 'device',
        visible: false,
        caption: { ru: 'Оборудование', en: 'Equipment' },
      },
      application: {
        name: 'app',
        visible: false,
        caption: { ru: 'Приложение', en: ' Application' },
      },
    },
    level: {
      error: {
        name: 'error',
        visible: false,
        caption: { ru: 'Ошибка', en: 'Error' },
      },
      info: {
        name: 'info',
        visible: false,
        caption: { ru: 'Информация', en: ' info' },
      },
      warn: {
        name: 'warn',
        visible: false,
        caption: { ru: 'Предупреждение', en: ' Warning' },
      },
    },
    detail: {
      id: {
        name: 'id',
        type: 'text',
        caption: { ru: 'ID#', en: 'ID#' },
        units: { ru: '', en: '' },
      },
      date: {
        name: 'date',
        type: 'text',
        caption: { ru: 'Время', en: 'Time' },
        units: { ru: '', en: '' },
      },
      level: {
        name: 'level',
        type: 'text',
        caption: { ru: 'Уровень', en: 'Level' },
        units: { ru: '', en: '' },
      },
      message: {
        name: 'message',
        type: 'text',
        caption: { ru: 'Сообщение', en: 'Message' },
        units: { ru: '', en: '' },
      },
      qos: {
        name: 'qos',
        type: 'text',
        caption: { ru: 'Кач. обслуж.', en: 'Qos' },
        units: { ru: '', en: '' },
      },
      source_id: {
        name: 'source_id',
        type: 'text',
        caption: { ru: 'Источник', en: 'Source ID#' },
        units: { ru: '', en: '' },
      },
      source_type: {
        name: 'source_type',
        type: 'text',
        caption: { ru: 'Тип источника', en: 'Source type' },
        units: { ru: '', en: '' },
      },
      type: {
        name: 'type',
        type: 'text',
        caption: { ru: 'Тип', en: 'Type' },
        units: { ru: '', en: '' },
      },
    },
    filter: {
      level: {
        values: {
          all: { name: { ru: 'Все', en: 'All' } },
          error: { name: { ru: 'Ошибка', en: 'Error' } },
          info: { name: { ru: 'Информация', en: 'Info' } },
          warn: { name: { ru: 'Предупреждение', en: 'Warning' } },
        },
        default_value: 'all',
      },
      type: {
        values: {
          all: { name: { ru: 'Все', en: 'All' } },
          equipment: {
            name: { ru: 'Оборудоание.* (Все)', en: 'Equipment.* (All)' },
          },
          'equipment.onError': {
            name: { ru: 'Оборудоание. Ошибка', en: 'Equipment. Error' },
          },
          'equipment.unSubscribed': {
            name: {
              ru: 'Оборудоание. Связь утеряна',
              en: 'Equipment. Connection lost',
            },
          },
          'equipment.onSubscribe': {
            name: {
              ru: 'Оборудоание. Связь установлена',
              en: 'Equipment. Connection',
            },
          },
          'equipment.changeOptions': {
            name: {
              ru: 'Оборудоание. Изменены настройки',
              en: 'Equipment. Change Options',
            },
          },
          sensor: { name: { ru: 'Датчик.* (Все)', en: 'Sensor.* (All)' } },
          'sensor.onError': {
            name: { ru: 'Датчик. Ошибка', en: 'Sensor Error' },
          },
          'sensor.onClose': {
            name: { ru: 'Датчик. Связь утеряна', en: 'Sensor Connection lost' },
          },
          'sensor.onSubscribe': {
            name: { ru: 'Датчик. Связь установлена', en: 'Sensor Connection' },
          },
          'sensor.update': {
            name: {
              ru: 'Датчик. Изменены настройки',
              en: 'Sensor Change Options',
            },
          },
        },
        default_value: 'all',
      },
      period: {
        name: { ru: 'Период', en: 'Period' },
        values: {
          all: { name: { ru: 'За все время', en: 'All time' } },
          custom: { name: { ru: 'Произвольный', en: 'Custom' } },
          day: { name: { ru: 'За сегодня', en: 'Today' } },
          week: { name: { ru: 'За неделю', en: 'This week' } },
          month: { name: { ru: 'За месяц', en: 'Month' } },
          year: { name: { ru: 'За год', en: 'Year' } },
        },
        default_value: 'all',
      },
      clear: { name: { ru: 'Очистить фильтр', en: 'Reset filter' } },
    },
  },
  Parameters: {
    list: {
      parameterId: {
        name: 'parameterId',
        sortable: true,
        caption: { ru: 'Ид.', en: 'ID' },
      },
      parameter: {
        name: 'parameter',
        sortable: true,
        caption: { ru: 'Параметр', en: 'Parameter' },
      },
      property: {
        name: 'property',
        sortable: true,
        caption: { ru: 'Свойство', en: 'Property' },
      },
      type: {
        name: 'type',
        sortable: true,
        caption: { ru: 'Тип', en: 'Type' },
      },
      unit: {
        name: 'unit',
        sortable: true,
        caption: { ru: 'Ед.', en: 'Unit' },
      },
    },
  },
  Paired: {
    devices: {
      list: {
        owned: {
          name: 'owner',
          sortable: true,
          caption: { ru: 'Инд.', en: 'Ind' },
        },
        id: { name: 'id', sortable: true, caption: { ru: '#', en: '#' } },
        uin: {
          name: 'uin',
          sortable: false,
          caption: { ru: 'Серийный номер', en: 'Serial number' },
        },
        date: {
          name: 'date_made',
          sortable: true,
          caption: { ru: 'Дата', en: 'Date' },
        },
        model: {
          name: 'model_name',
          sortable: true,
          caption: { ru: 'Модель', en: 'Model' },
        },
        name: {
          name: 'name',
          sortable: true,
          caption: { ru: 'Организция', en: 'Customer' },
        },
        errors: {
          name: 'errors',
          sortable: true,
          caption: { ru: 'Ошибки', en: 'Errors' },
        },
      },
    },
    sensors: {
      list: {
        id: { name: 'id', sortable: true, caption: { ru: 'ID', en: 'ID' } },
        address: {
          name: 'address',
          sortable: true,
          caption: { ru: 'MAC адрес', en: 'MAC address' },
        },
        firmware: {
          name: 'firmware',
          sortable: true,
          caption: { ru: 'Версия ПО', en: 'Firmware' },
        },
        vendor: {
          name: 'manufacturer',
          sortable: true,
          caption: { ru: 'Производитель', en: 'Vendor' },
        },
        control: {
          name: 'control',
          sortable: false,
          caption: { ru: '', en: '' },
        },
      },
    },
    modals: {
      remove: {
        caption: { ru: 'Удаление записи', en: 'Delete record' },
        body: { ru: 'Удалить текущую запись?', en: 'Delete current record?' },
        done: {
          ru: 'Запись успешно удалена',
          en: 'Record deleted successfully',
        },
      },
    },
  },
  Models: {
    list: {
      ind: { name: 'ind', sortable: false, caption: { ru: 'Инд.', en: 'Ind' } },
      id: { name: 'id', sortable: true, caption: { ru: '№', en: '#' } },
      name: {
        name: 'name',
        sortable: true,
        caption: { ru: 'Название', en: 'Name' },
      },
      kind: {
        name: 'kind',
        sortable: true,
        caption: { ru: 'Тип', en: 'Kind' },
      },
      description: {
        name: 'description',
        sortable: true,
        caption: { ru: 'Описание', en: 'Description' },
      },
    },
    add: {
      caption: { ru: 'Создать модель', en: 'Add model' },
    },
    remove: {
      caption: { ru: 'Удаление записи', en: 'Delete record' },
      body: { ru: 'Удалить текущую запись?', en: 'Delete current record?' },
      done: { ru: 'Запись успешно удалена', en: 'Record deleted successfully' },
    },
    detail: {
      caption: { ru: 'Редактирование модели', en: 'Edit model' },
      name: {
        name: 'name',
        caption: { ru: 'Название', en: 'Name' },
        units: { ru: '', en: '' },
        default_value: '',
        empty: { ru: 'Это обязательное поле', en: 'This is a required field' },
      },
      description: {
        name: 'description',
        caption: { ru: 'Описание', en: 'Description' },
        units: { ru: '', en: '' },
        default_value: '',
      },
      docs: {
        name: 'docs',
        caption: { ru: 'Документация', en: 'Documentation' },
        units: { ru: '', en: '' },
        default_value: '',
      },
      kind: {
        name: 'kind',
        caption: { ru: 'Тип', en: 'Kind' },
        values: {
          endpoint: { name: { ru: 'Конечное', en: 'End Point' } },
          switch: { name: { ru: 'Коммутирующее', en: 'Switching' } },
        },
        default_value: 'endpoint',
      },
      is_portable: {
        name: 'is_portable',
        caption: { ru: 'Переносное', en: 'Portable' },
        units: { ru: '', en: '' },
        default_value: '',
      },
      fieldset: {
        global: { caption: { ru: 'Общие параметры', en: 'Common parameters' } },
        specification: { caption: { ru: 'Спецификация', en: 'Specification' } },
        options: {
          caption: {
            ru: 'Дополнительные характеристики',
            en: 'Additional Options',
          },
        },
        description: { caption: { ru: 'Описание', en: 'Description' } },
      },
    },
    result: {
      empty: { ru: 'Журнал пуст', en: 'No records' },
    },
    popupmenu: {
      items: {
        0: {
          index: 0,
          type: 'item',
          name: 'edit',
          caption: { ru: 'Редактировать', en: 'Edit' },
          enabled: true,
        },
        1: { index: -1, type: 'selector' },
        2: {
          index: 1,
          type: 'item',
          name: 'delete',
          caption: { ru: 'Удалить', en: 'Delete' },
          enabled: true,
        },
      },
    },
    modals: {
      remove: {
        caption: { ru: 'Удаление записи', en: 'Delete record' },
        body: { ru: 'Удалить текущую запись?', en: 'Delete current record?' },
        done: {
          ru: 'Запись успешно удалена',
          en: 'Record deleted successfully',
        },
      },
    },
  },
  Owner: {
    list: {
      login: {
        name: 'email',
        sortable: true,
        caption: { ru: 'Логин', en: 'Login' },
      },
      name: {
        name: 'name',
        sortable: true,
        caption: { ru: 'Пользователь', en: 'User' },
      },
      phone: {
        name: 'phone',
        sortable: true,
        caption: { ru: 'Телефон', en: 'Phone Number' },
      },
      control: { name: 'control', sortable: true, caption: { ru: '', en: '' } },
    },
    modals: {
      remove: {
        caption: { ru: 'Удаление записи', en: 'Delete record' },
        body: { ru: 'Удалить текущую запись?', en: 'Delete current record?' },
        done: {
          ru: 'Запись успешно удалена',
          en: 'Record deleted successfully',
        },
      },
    },
  },
  Certificates: {
    caption: { ru: 'Сертификат', en: 'Certificate' },
    list: {
      id: { name: 'id', sortable: true, caption: { ru: 'ID', en: 'ID' } },
      date: {
        name: 'date',
        sortable: true,
        caption: { ru: 'Дата', en: 'Date' },
      },
      ca: { name: 'ca', sortable: true, caption: { ru: 'CA', en: 'CA' } },
      expiry: {
        name: 'expiry',
        sortable: true,
        caption: { ru: 'Срок действия', en: 'Expiry' },
      },
      type: {
        name: 'type',
        sortable: true,
        caption: { ru: 'Тип', en: 'Type' },
      },
      state: {
        name: 'state',
        sortable: true,
        caption: { ru: 'Состояние', en: 'State' },
      },
    },
    detail: {
      id: {
        name: 'id',
        type: 'text',
        caption: { ru: 'ID#', en: 'ID#' },
        units: { ru: '', en: '' },
      },
      date: {
        name: 'date',
        type: 'text',
        caption: { ru: 'Дата', en: 'Date' },
        units: { ru: '', en: '' },
      },
      ca: {
        name: 'ca',
        type: 'text',
        caption: { ru: 'Центр сертификации (CA)', en: 'CA' },
        units: { ru: '', en: '' },
      },
      expiry: {
        name: 'expiry',
        type: 'text',
        caption: { ru: 'Срок действия', en: 'Expiry' },
        units: { ru: '', en: '' },
      },
      type: {
        name: 'type',
        type: 'text',
        caption: { ru: 'Тип', en: 'Type' },
        units: { ru: '', en: '' },
      },
      publicKey: {
        name: 'publicKey',
        type: 'text',
        caption: { ru: 'Публичный Ключ', en: 'Public Key' },
        units: { ru: '', en: '' },
      },
      sign: {
        name: 'sign',
        type: 'text',
        caption: { ru: 'Подпись', en: 'Sign' },
        units: { ru: '', en: '' },
      },
      state: {
        name: 'state',
        type: 'text',
        caption: { ru: 'Состояние', en: 'State' },
        units: { ru: '', en: '' },
      },
    },
  },
  parametersTable: {
    parameter: {
      name: 'parameter',
      sortable: true,
      caption: { ru: 'Параметр', en: 'Parameter' },
    },
    value: {
      name: 'value',
      sortable: false,
      caption: { ru: 'Значение', en: 'Value' },
    },
  },
}

export default GRes
