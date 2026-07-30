export const SYSTEM_STATE_VERSION = 1

export const defaultSystemState = {
  version: SYSTEM_STATE_VERSION,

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

  tables: {},

  layout: {
    theme: null,
  },
}
