import { useState } from 'react'
import {
  getApplicationSettings,
  saveApplicationSettings,
} from '../features/settings/model/settingsStorage'
import './adminSettingsPage.css'
import { useTranslation } from '../shared/lib/localization'

const timezoneOptions = [
  ['UTC+02', 'settings.timezones.utc02'],
  ['UTC+03', 'settings.timezones.utc03'],
  ['UTC+04', 'settings.timezones.utc04'],
  ['UTC+05', 'settings.timezones.utc05'],
  ['UTC+06', 'settings.timezones.utc06'],
  ['UTC+07', 'settings.timezones.utc07'],
  ['UTC+08', 'settings.timezones.utc08'],
  ['UTC+09', 'settings.timezones.utc09'],
  ['UTC+10', 'settings.timezones.utc10'],
  ['UTC+11', 'settings.timezones.utc11'],
  ['UTC+12', 'settings.timezones.utc12'],
]

export default function AdminSettingsPage() {
  const { t } = useTranslation()
  const [settings, setSettings] = useState(getApplicationSettings)
  const [isSaved, setIsSaved] = useState(false)

  function changeSetting(name, value) {
    const nextSettings = saveApplicationSettings({
      ...settings,
      [name]: value,
    })

    setSettings(nextSettings)
    setIsSaved(true)

    window.setTimeout(() => setIsSaved(false), 1200)
  }

  return (
    <section className="admin-settings-page">
      <header className="admin-settings-page__header">
        <div>
          <h1>{t('settings.admin.title')}</h1>
          <p>{t('settings.admin.description')}</p>
        </div>

        {isSaved && (
          <span className="admin-settings-page__status">
            {t('common.status.saved')}
          </span>
        )}
      </header>

      <div className="admin-settings-page__grid">
        <section className="admin-settings-card">
          <h2>{t('settings.sections.general')}</h2>

          <label className="admin-settings-field">
            <span>{t('language.label')}</span>

            <select
              value={settings.language}
              onChange={(event) =>
                changeSetting('language', event.target.value)
              }
            >
              <option value="auto">{t('language.auto')}</option>
              <option value="ru">{t('language.ru')}</option>
              <option value="en">{t('language.en')}</option>
            </select>
          </label>

          <label className="admin-settings-field">
            <span>{t('settings.timezone')}</span>

            <select
              value={settings.timezone}
              onChange={(event) =>
                changeSetting('timezone', event.target.value)
              }
            >
              {timezoneOptions.map(([value, labelKey]) => (
                <option key={value} value={value}>
                  {value} {t(labelKey)}
                </option>
              ))}
            </select>
          </label>
        </section>

        <section className="admin-settings-card">
          <h2>{t('settings.admin.notifications')}</h2>

          <label className="admin-settings-switch">
            <input
              type="checkbox"
              checked={Boolean(settings.notice)}
              onChange={(event) =>
                changeSetting('notice', event.target.checked)
              }
            />
            <span>{t('settings.admin.enableNotifications')}</span>
          </label>

          <label className="admin-settings-switch">
            <input
              type="checkbox"
              checked={Boolean(settings.noticesound)}
              onChange={(event) =>
                changeSetting('noticesound', event.target.checked)
              }
            />
            <span>{t('settings.admin.enableSoundNotifications')}</span>
          </label>
        </section>
      </div>
    </section>
  )
}
