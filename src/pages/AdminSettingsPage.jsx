import { useState } from 'react'
import {
  getApplicationSettings,
  saveApplicationSettings,
} from '../features/settings/model/settingsStorage'
import './adminSettingsPage.css'

const timezoneOptions = [
  ['UTC+02', 'UTC+02 Калининградское время'],
  ['UTC+03', 'UTC+03 Московское время'],
  ['UTC+04', 'UTC+04 Самарское время'],
  ['UTC+05', 'UTC+05 Екатеринбургское время'],
  ['UTC+06', 'UTC+06 Омское время'],
  ['UTC+07', 'UTC+07 Красноярское время'],
  ['UTC+08', 'UTC+08 Иркутское время'],
  ['UTC+09', 'UTC+09 Якутское время'],
  ['UTC+10', 'UTC+10 Владивостокское время'],
  ['UTC+11', 'UTC+11 Среднеколымское время'],
  ['UTC+12', 'UTC+12 Камчатское время'],
]

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(getApplicationSettings)
  const [status, setStatus] = useState('')

  function changeSetting(name, value) {
    setSettings((currentSettings) => ({
      ...currentSettings,
      [name]: value,
    }))
  }

  function handleSave() {
    const nextSettings = saveApplicationSettings(settings)

    setSettings(nextSettings)
    setStatus('Сохранено')

    window.setTimeout(() => setStatus(''), 1200)
  }

  return (
    <section className="admin-settings-page">
      <header className="admin-settings-page__header">
        <div>
          <h1>Настройки</h1>
          <p>Локальные настройки интерфейса администратора</p>
        </div>

        {status && (
          <span className="admin-settings-page__status">{status}</span>
        )}
      </header>

      <div className="admin-settings-page__grid">
        <section className="admin-settings-card">
          <h2>Общие</h2>

          <label className="admin-settings-field">
            <span>Язык</span>
            <select
              value={settings.language}
              onChange={(event) =>
                changeSetting('language', event.target.value)
              }
            >
              <option value="auto">Системный</option>
              <option value="ru">Русский</option>
              <option value="en">Английский</option>
            </select>
          </label>

          <label className="admin-settings-field">
            <span>Часовой пояс</span>
            <select
              value={settings.timezone}
              onChange={(event) =>
                changeSetting('timezone', event.target.value)
              }
            >
              {timezoneOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </section>

        <section className="admin-settings-card">
          <h2>Уведомления</h2>

          <label className="admin-settings-switch">
            <input
              type="checkbox"
              checked={Boolean(settings.notice)}
              onChange={(event) =>
                changeSetting('notice', event.target.checked)
              }
            />
            <span>Включить уведомления</span>
          </label>

          <label className="admin-settings-switch">
            <input
              type="checkbox"
              checked={Boolean(settings.noticesound)}
              onChange={(event) =>
                changeSetting('noticesound', event.target.checked)
              }
            />
            <span>Включить звуковые уведомления</span>
          </label>
        </section>
      </div>
      <div className="admin-settings-page__actions">
        <button type="button" onClick={handleSave}>
          Сохранить
        </button>
      </div>
    </section>
  )
}
