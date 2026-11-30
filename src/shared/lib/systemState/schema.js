export const SYSTEM_STATE_VERSION = 1

export const defaultApplicationSettings = {
  language: 'auto',
  timezone: 'UTC+05',
  navigationMode: 'expanding',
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

export const defaultSystemState = {
  version: SYSTEM_STATE_VERSION,

  settings: {
    ...defaultApplicationSettings,
  },

  dashboard: {
    layoutsByUserId: {},
  },

  archive: {
    treeOpenIds: [],
    selectedDatasetId: null,
    infoOpen: true,
    sidebarWidth: 265,
    infoWidth: 350,
    tableWidth: 30,

    datasets: {},
  },

  schemes: {
    treeOpenIds: [],
    selectedSchemeId: null,
    sidebarWidth: 265,

    openedSchemeIds: [],
    viewerBySchemeId: {},
  },

  equipment: {
    treeOpenIds: [],
    sidebarWidth: 265,
  },

  tables: {},

  layout: {
    theme: null,
  },
}
