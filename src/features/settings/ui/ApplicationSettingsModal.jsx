import { useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import {
  getApplicationSettings,
  saveApplicationSettings,
} from '../model/settingsStorage'
import './settings.css'
import { formatHotkey } from '../../../shared/lib/hotkeys'
import { APP_RELEASE } from '../../../shared/config/appRelease'
import { useTranslation } from '../../../shared/lib/localization'
import { NAVIGATION_UI } from '../../../shared/config/navigation'

const switches = [['togreet', 'settings.switches.hideGreeting']]

const schemeHotkeys = [
  ['hotKeySchemeCreate', 'settings.hotkeys.scheme.create'],
  ['hotKeySchemeEdit', 'settings.hotkeys.scheme.edit'],
  ['hotKeySchemePrev', 'settings.hotkeys.scheme.previous'],
  ['hotKeySchemeNext', 'settings.hotkeys.scheme.next'],
  ['hotKeySchemeRename', 'settings.hotkeys.scheme.rename'],
  ['hotKeySchemeRemove', 'settings.hotkeys.scheme.remove'],
]

const datasetHotkeys = [
  ['hotKeyDatasetCreate', 'settings.hotkeys.dataset.create'],
  ['hotKeyDatasetEdit', 'settings.hotkeys.dataset.edit'],
  ['hotKeyDatasetPrev', 'settings.hotkeys.dataset.previous'],
  ['hotKeyDatasetNext', 'settings.hotkeys.dataset.next'],
  ['hotKeyDatasetRename', 'settings.hotkeys.dataset.rename'],
  ['hotKeyDatasetRemove', 'settings.hotkeys.dataset.remove'],
]

export default function ApplicationSettingsModal({ onClose }) {
  const { t } = useTranslation()
  const [settings, setSettings] = useState(getApplicationSettings)
  const [isSaved, setIsSaved] = useState(false)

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
    setIsSaved(true)

    window.setTimeout(() => setIsSaved(false), 1200)
  }

  return (
    <Modal
      isOpen
      title={t('settings.applicationTitle')}
      size="lg"
      onClose={onClose}
      showDefaultAction={false}
    >
      <div className="application-settings">
        <fieldset>
          <legend>{t('settings.sections.general')}</legend>

          <label className="application-settings__select">
            {t('language.label')}

            <select
              value={settings.language}
              onChange={(event) =>
                updateSetting('language', event.target.value)
              }
            >
              <option value="auto">{t('language.auto')}</option>
              <option value="ru">{t('language.ru')}</option>
              <option value="en">{t('language.en')}</option>
            </select>
          </label>
          {NAVIGATION_UI === 'legacy' && (
            <label className="application-settings__select">
              {t('settings.navigation.label')}

              <select
                value={settings.navigationMode}
                onChange={(event) =>
                  updateSetting('navigationMode', event.target.value)
                }
              >
                <option value="expanding">
                  {t('settings.navigation.expanding')}
                </option>
                <option value="drawer">
                  {t('settings.navigation.drawer')}
                </option>
                <option value="popover">
                  {t('settings.navigation.popover')}
                </option>
                <option value="footer">
                  {t('settings.navigation.footer')}
                </option>
              </select>
            </label>
          )}

          <label className="application-settings__select">
            {t('settings.timezone')}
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

          {switches.map(([name, labelKey]) => (
            <label className="application-settings__switch" key={name}>
              <input
                type="checkbox"
                checked={Boolean(settings[name])}
                onChange={(event) => updateSetting(name, event.target.checked)}
              />

              <span>{t(labelKey)}</span>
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

            <span>
              {t('settings.hideUpdateNotice', {
                version: APP_RELEASE.version,
              })}
            </span>
          </label>
        </fieldset>

        <fieldset className="application-settings__fieldset">
          <legend>{t('settings.sections.schemeHotkeys')}</legend>

          {schemeHotkeys.map(([name, labelKey]) => (
            <label className="application-settings__hotkey" key={name}>
              <span>{t(labelKey)}</span>

              <input
                value={formatHotkey(settings[name])}
                readOnly
                onKeyDown={(event) => handleHotkeyChange(name, event)}
              />
            </label>
          ))}
        </fieldset>

        <fieldset className="application-settings__fieldset">
          <legend>{t('settings.sections.datasetHotkeys')}</legend>
          {datasetHotkeys.map(([name, labelKey]) => (
            <label className="application-settings__hotkey" key={name}>
              <span>{t(labelKey)}</span>

              <input
                value={formatHotkey(settings[name])}
                readOnly
                onKeyDown={(event) => handleHotkeyChange(name, event)}
              />
            </label>
          ))}
        </fieldset>

        {isSaved && (
          <p className="application-settings__status">
            {t('common.status.saved')}
          </p>
        )}

        <div className="application-settings__actions">
          <button type="button" onClick={onClose}>
            {t('common.actions.close')}
          </button>
        </div>
      </div>
    </Modal>
  )
}
