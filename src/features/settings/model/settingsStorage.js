const SETTINGS_STORAGE_KEY = '_settings'

export const defaultSettings = {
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
  dismissedUpdateVersion: null,
  hotKeySchemeCreate: 'KeyN',
  hotKeySchemeEdit: 'KeyE',
  hotKeySchemePrev: 'ArrowUp',
  hotKeySchemeNext: 'ArrowDown',
  hotKeySchemeRename: 'KeyR',
  hotKeySchemeRemove: 'KeyD',

  hotKeyDatasetCreate: 'KeyN',
  hotKeyDatasetEdit: 'KeyE',
  hotKeyDatasetPrev: 'ArrowUp',
  hotKeyDatasetNext: 'ArrowDown',
  hotKeyDatasetRename: 'KeyR',
  hotKeyDatasetRemove: 'KeyD',
}

export function getApplicationSettings() {
  const value = localStorage.getItem(SETTINGS_STORAGE_KEY)

  if (!value) {
    return { ...defaultSettings }
  }

  try {
    return {
      ...defaultSettings,
      ...JSON.parse(value),
    }
  } catch {
    return { ...defaultSettings }
  }
}

export function saveApplicationSettings(settings) {
  const nextSettings = {
    ...defaultSettings,
    ...settings,
  }

  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(nextSettings))

  return nextSettings
}
