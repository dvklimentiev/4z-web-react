function createEntry() {
  return {
    controller: null,
    promise: null,
    snapshot: {
      items: [],
      isLoading: false,
      isLoaded: false,
      error: null,
    },
  }
}

export default class AccessDirectoryCache {
  constructor(loaders) {
    this.loaders = new Map(Object.entries(loaders))
    this.entries = new Map(
      [...this.loaders.keys()].map((name) => [name, createEntry()]),
    )
    this.listeners = new Set()
  }

  getEntry(name) {
    const entry = this.entries.get(name)

    if (!entry) {
      throw new Error(`Неизвестный справочник: ${name}`)
    }

    return entry
  }

  getSnapshot(name) {
    return this.getEntry(name).snapshot
  }

  subscribe(listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  emit() {
    this.listeners.forEach((listener) => listener())
  }

  load(name) {
    const entry = this.getEntry(name)

    if (entry.promise) return entry.promise

    if (entry.snapshot.isLoaded) {
      return Promise.resolve(entry.snapshot.items)
    }

    const controller = new AbortController()

    entry.controller = controller
    entry.snapshot = {
      ...entry.snapshot,
      isLoading: true,
      error: null,
    }

    entry.promise = Promise.resolve()
      .then(() => {
        controller.signal.throwIfAborted()

        return this.loaders.get(name)({
          signal: controller.signal,
        })
      })
      .then((items) => {
        controller.signal.throwIfAborted()

        if (!Array.isArray(items)) {
          throw new Error(`Справочник ${name} должен возвращать массив`)
        }

        entry.snapshot = {
          items: [...items],
          isLoading: false,
          isLoaded: true,
          error: null,
        }

        this.emit()
        return entry.snapshot.items
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          entry.snapshot = {
            items: [],
            isLoading: false,
            isLoaded: false,
            error,
          }

          this.emit()
        }

        throw error
      })
      .finally(() => {
        entry.promise = null
        entry.controller = null
      })

    this.emit()
    return entry.promise
  }

  preload() {
    return Promise.allSettled(
      [...this.loaders.keys()].map((name) => this.load(name)),
    )
  }

  byId(name, id) {
    if (id == null) return null

    return (
      this.getSnapshot(name).items.find(
        (item) => String(item.id) === String(id),
      ) ?? null
    )
  }

  byName(name, value) {
    return (
      this.getSnapshot(name).items.find((item) => item.name === value) ?? null
    )
  }

  invalidate(name) {
    const entry = this.getEntry(name)

    this.entries.set(name, createEntry())
    entry.controller?.abort()
    this.emit()
  }

  reload(name) {
    this.invalidate(name)
    return this.load(name)
  }

  clear() {
    for (const [name, entry] of this.entries) {
      this.entries.set(name, createEntry())
      entry.controller?.abort()
    }

    this.emit()
  }
}
