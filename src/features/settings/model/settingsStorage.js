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
  hotKeyDialogThink: 'KeyQ',
  hotKeyDialogOpen: 'KeyD',
  hotKeyDialogLeft: 'KeyL',
  hotKeyVisitorBlocked: 'KeyB',
  hotKeyDialogTransfer: 'KeyX',
  hotKeyDialogResend: 'KeyI',
  hotKeyDialogPrev: 'ArrowUp',
  hotKeyDialogNext: 'ArrowDown',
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
