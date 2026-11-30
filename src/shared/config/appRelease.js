export const APP_RELEASE = Object.freeze({
  id: '26.12.01',
  version: 'v26.12.01',

  changes: [
    {
      title: {
        ru: 'Обновлено боковое меню',
        en: 'Redesigned navigation menu',
      },
      details: [
        {
          text: {
            ru: 'Нажмите на аватар в боковой панели, чтобы отредактировать профиль или сменить аккаунт.',
            en: 'Select your avatar in the sidebar to edit your profile or switch accounts.',
          },
        },
        {
          text: {
            ru: 'В меню под шестерёнкой можно сменить тему и язык, открыть файлы и настройки приложения, отправить отзыв или посмотреть сведения о версии.',
            en: 'Open the gear menu to change the theme or language, browse files, open application settings, send feedback, or view release information.',
          },
        },
      ],
    },
    {
      title: {
        ru: 'Новый раздел «Файлы» и галерея изображений',
        en: 'New Files section and image gallery',
      },
      details: [
        {
          text: {
            ru: 'Выберите один или несколько файлов на устройстве или перетащите их в окно загрузки. До отправки можно изменить имя каждого файла, сохранив расширение, или убрать файл из очереди.',
            en: 'Select one or more files on your device or drag them into the upload window. Before uploading, you can rename each file while keeping its extension, or remove it from the queue.',
          },
        },
        {
          text: {
            ru: 'На вкладке «Файлы» доступны список и плитка. Ищите файлы по имени, фильтруйте по категории и расширению, сортируйте по дате загрузки или названию.',
            en: 'Browse files in a list or grid. Search by name, filter by category and extension, and sort by upload date or file name.',
          },
        },
        {
          text: {
            ru: 'Во вкладке «Галерея» собраны изображения. Откройте фото на весь экран, чтобы увеличить его, посмотреть в исходном размере или перейти к следующему.',
            en: 'The Gallery tab brings your images together. Open a photo in the full-screen viewer to zoom in, see it at its original size, or move to the next image.',
          },
        },
        {
          text: {
            ru: 'В карточке файла видны тип, размер и дата загрузки. Здесь можно открыть оригинал, скопировать ссылку и удалить файл с подтверждением.',
            en: 'File details show the type, size, and upload date. You can open the original, copy its link, or delete the file after confirming.',
          },
        },
      ],
    },
    {
      title: {
        ru: 'Выбор изображений для мнемосхем',
        en: 'Choose images for diagrams',
      },
      details: [
        {
          text: {
            ru: 'В редакторе выделите элемент «Изображение» и нажмите «Выбрать из галереи» в его свойствах. Выбранное фото появится на схеме. При необходимости ссылку на изображение можно ввести вручную.',
            en: 'Select an Image element in the diagram editor and choose “Choose from gallery” in its properties. The selected photo appears on the diagram. You can also enter an image URL manually.',
          },
        },
        {
          text: {
            ru: 'Если сохранённая ссылка на изображение из хранилища перестала открываться, редактор и режим просмотра запрашивают новую ссылку. Пересохранять схему для этого не нужно.',
            en: 'If a stored image link stops working, the editor and diagram viewer request a fresh link. You do not need to save the diagram again.',
          },
        },
      ],
    },
    {
      title: {
        ru: 'Контроль доступа к файлам',
        en: 'File access controls',
      },
      details: [
        {
          text: {
            ru: 'Просмотр списка, загрузка и удаление файлов используют отдельные права доступа. Пользователю с правом просмотра можно открыть галерею без права удалять файлы.',
            en: 'Listing, uploading, and deleting files use separate permissions. Users can be given access to the gallery without permission to delete files.',
          },
        },
        {
          text: {
            ru: 'В панели администратора действия сгруппированы по разделам. Это упрощает выбор нужного действия при проверке прав пользователя.',
            en: 'Actions are grouped by section in the administration panel, making it easier to select an action when checking a user’s permissions.',
          },
        },
      ],
    },
    {
      title: {
        ru: 'Исправления в архиве, оборудовании и техобслуживании',
        en: 'Archive, equipment, and maintenance fixes',
      },
      details: [
        {
          text: {
            ru: 'После изменения набора параметров в архиве значения загружаются заново. Если сервер долго не отвечает, приложение предлагает уменьшить период запроса.',
            en: 'Archive values reload after you change the selected parameters. If the request times out, the application suggests a shorter date range.',
          },
        },
        {
          text: {
            ru: 'Исправлена привязка работ по техническому обслуживанию к оборудованию. В карточке оборудования параметры теперь можно просматривать списком или карточками.',
            en: 'Maintenance tasks are now linked to the correct equipment. Equipment parameters can be viewed as a list or as cards.',
          },
        },
      ],
    },
  ],
})
