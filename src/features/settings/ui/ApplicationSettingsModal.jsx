import { useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import {
  getApplicationSettings,
  saveApplicationSettings,
} from '../model/settingsStorage'
import './settings.css'
import { formatHotkey } from '../../../shared/lib/hotkeys'
import { APP_RELEASE } from '../../../shared/config/appRelease'

const switches = [
  ['currentinterrupt', 'Закрывать текущий диалог, если посетитель ушел'],
  ['dialogclear', 'Удалять диалоги посетителей, покинувших сайт'],
  ['visitorclear', 'Удалять посетителей, покинувших сайт'],
  ['togreet', 'Не показывать окно приветствия'],
  ['noticesound', 'Включить звуковые уведомления'],
  ['messagesound', 'Звук входящего сообщения'],
  ['notice', 'Включить системные уведомления'],
  ['noticeaccept', 'Другой оператор принял диалог'],
]

const schemeHotkeys = [
  ['hotKeySchemeCreate', 'Новая схема'],
  ['hotKeySchemeEdit', 'Редактор схем'],
  ['hotKeySchemePrev', 'Предыдущая схема'],
  ['hotKeySchemeNext', 'Следующая схема'],
  ['hotKeySchemeRename', 'Переименовать схему'],
  ['hotKeySchemeRemove', 'Удалить схему'],
]

const datasetHotkeys = [
  ['hotKeyDatasetCreate', 'Новый dataset'],
  ['hotKeyDatasetEdit', 'Редактор dataset'],
  ['hotKeyDatasetPrev', 'Предыдущий dataset'],
  ['hotKeyDatasetNext', 'Следующий dataset'],
  ['hotKeyDatasetRename', 'Переименовать dataset'],
  ['hotKeyDatasetRemove', 'Удалить dataset'],
]

export default function ApplicationSettingsModal({ onClose }) {
  const [settings, setSettings] = useState(getApplicationSettings)
  const [status, setStatus] = useState('')

  function handleHotkeyChange(name, event) {
    event.preventDefault()

    if (
      event.code === 'ControlLeft' ||
      event.code === 'ControlRight' ||
      event.code === 'ShiftLeft' ||
      event.code === 'ShiftRight' ||
      event.code === 'AltLeft' ||
      event.code === 'AltRight' ||
      event.code === 'MetaLeft' ||
      event.code === 'MetaRight'
    ) {
      return
    }

    updateSetting(name, event.code)
  }

  function updateSetting(name, value) {
    const nextSettings = saveApplicationSettings({
      ...settings,
      [name]: value,
    })

    setSettings(nextSettings)
    setStatus('Сохранено')

    window.setTimeout(() => setStatus(''), 1200)
  }

  return (
    <Modal
      isOpen
      title="Настройки приложения"
      size="lg"
      onClose={onClose}
      showDefaultAction={false}
    >
      <div className="application-settings">
        <fieldset>
          <legend>Общие</legend>

          <label className="application-settings__select">
            Язык
            <select
              value={settings.language}
              onChange={(event) =>
                updateSetting('language', event.target.value)
              }
            >
              <option value="auto">Системный</option>
              <option value="ru">Русский</option>
              <option value="en">Английский</option>
            </select>
          </label>

          <label className="application-settings__select">
            Часовой пояс
            <select
              value={settings.timezone}
              onChange={(event) =>
                updateSetting('timezone', event.target.value)
              }
            >
              {Array.from({ length: 11 }, (_, index) => index + 2).map(
                (offset) => {
                  const value = `UTC+${String(offset).padStart(2, '0')}`

                  return (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  )
                },
              )}
            </select>
          </label>

          {switches.slice(0, 4).map(([name, label]) => (
            <label className="application-settings__switch" key={name}>
              <input
                type="checkbox"
                checked={Boolean(settings[name])}
                onChange={(event) => updateSetting(name, event.target.checked)}
              />
              <span>{label}</span>
            </label>
          ))}

          <label className="application-settings__switch">
            <input
              type="checkbox"
              checked={settings.dismissedUpdateVersion === APP_RELEASE.id}
              onChange={(event) =>
                updateSetting(
                  'dismissedUpdateVersion',
                  event.target.checked ? APP_RELEASE.id : null,
                )
              }
            />

            <span>Не показывать окно об обновлении {APP_RELEASE.version}</span>
          </label>
        </fieldset>

        <fieldset>
          <legend>Звуки и уведомления</legend>

          {switches.slice(4).map(([name, label]) => (
            <label className="application-settings__switch" key={name}>
              <input
                type="checkbox"
                checked={Boolean(settings[name])}
                onChange={(event) => updateSetting(name, event.target.checked)}
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className="application-settings__fieldset">
          <legend>Горячие клавиши: Схемы</legend>

          {schemeHotkeys.map(([name, label]) => (
            <label className="application-settings__hotkey" key={name}>
              <span>{label}</span>
              <input
                value={formatHotkey(settings[name])}
                readOnly
                onKeyDown={(event) => handleHotkeyChange(name, event)}
              />
            </label>
          ))}
        </fieldset>

        <fieldset className="application-settings__fieldset">
          <legend>Горячие клавиши: Аналитика / datasets</legend>

          {datasetHotkeys.map(([name, label]) => (
            <label className="application-settings__hotkey" key={name}>
              <span>{label}</span>
              <input
                value={formatHotkey(settings[name])}
                readOnly
                onKeyDown={(event) => handleHotkeyChange(name, event)}
              />
            </label>
          ))}
        </fieldset>

        {status && <p className="application-settings__status">{status}</p>}

        <div className="application-settings__actions">
          <button type="button" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </Modal>
  )
}
