const initialState = {
  isExporting: false,
  exportProgress: 0,
  exportStage: null,
}

let snapshot = initialState
let hideTimer = null

const listeners = new Set()

function publish(nextState) {
  snapshot = nextState
  listeners.forEach((listener) => listener())
}

export const pdfExportStore = {
  subscribe(listener) {
    listeners.add(listener)

    return () => listeners.delete(listener)
  },

  getSnapshot() {
    return snapshot
  },

  tryStart() {
    if (snapshot.isExporting) return false

    clearTimeout(hideTimer)
    hideTimer = null

    publish({
      isExporting: true,
      exportProgress: 0,
      exportStage: 'loading',
    })

    return true
  },

  sync({ isExporting, exportProgress, exportStage }) {
    clearTimeout(hideTimer)
    hideTimer = null

    const nextState = {
      isExporting,
      exportProgress,
      exportStage,
    }

    publish(nextState)

    if (!isExporting && exportStage === 'ready' && exportProgress === 100) {
      hideTimer = setTimeout(() => {
        hideTimer = null

        if (snapshot === nextState) {
          publish(initialState)
        }
      }, 2000)
    }
  },
}
