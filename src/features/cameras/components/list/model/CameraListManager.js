import { createErrorState } from '../../../../../shared/lib/errorState'
import CameraListState from './CameraListState'

export default class CameraListManager {
  constructor() {
    this.state = new CameraListState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      items: [...this.state.items],
      isLoading: this.state.isLoading,
      error: this.state.error,
      page: this.state.page,
      hasLoaded: this.state.hasLoaded,
      search: this.state.search,
      enabled: this.state.enabled,
    }
  }

  getState() {
    return this.snapshot
  }

  subscribe(listener) {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  commit() {
    this.snapshot = this.createSnapshot()

    this.listeners.forEach((listener) => listener())
  }

  startLoading() {
    this.state.isLoading = true
    this.state.error = null

    this.commit()
  }

  finishLoading(items, page) {
    if (!Array.isArray(items)) {
      throw new Error('Camera list items must be an array.')
    }

    if (!Number.isInteger(page) || page < 0) {
      throw new Error('Invalid camera list page.')
    }

    this.state.items = [...items]
    this.state.page = page
    this.state.hasLoaded = true
    this.state.isLoading = false
    this.state.error = null

    this.commit()
  }

  failLoading(error, fallbackCode = 'load') {
    const code = error?.code

    this.state.isLoading = false
    this.state.error = createErrorState(
      {
        code: code === null || code === undefined ? '' : String(code),
        message: typeof error === 'string' ? error : (error?.message ?? ''),
      },
      fallbackCode,
    )

    this.commit()
  }

  setFilters({ search, enabled }) {
    this.state.search = search
    this.state.enabled = enabled

    // Старые карточки относятся к другим условиям поиска.
    this.state.items = []
    this.state.page = 0
    this.state.hasLoaded = false
    this.state.error = null

    this.commit()
  }

  reset() {
    this.state = new CameraListState()

    this.commit()
  }
}
