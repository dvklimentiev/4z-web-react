import CameraProfileFormState from './CameraProfileFormState'

export default class CameraProfileFormManager {
  constructor(isEditing) {
    this.state = new CameraProfileFormState(isEditing)
    this.listeners = new Set()
    this.snapshot = this.createSnapshot()
  }

  createSnapshot() {
    return {
      ...this.state,
      form: { ...this.state.form },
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

  patch(changes) {
    Object.assign(this.state, changes)
    this.snapshot = this.createSnapshot()
    this.listeners.forEach((listener) => listener())
  }

  changeField(name, value) {
    if (
      this.state.isLoading ||
      this.state.isSaving ||
      !this.state.isReady ||
      !Object.prototype.hasOwnProperty.call(this.state.form, name)
    ) {
      return
    }

    this.patch({
      form: {
        ...this.state.form,
        [name]: value,
      },
      submitError: null,
    })
  }

  setProfile({ camera, login }) {
    this.patch({
      form: {
        name: String(camera.name ?? ''),
        ip: String(camera.ip ?? ''),
        port: String(camera.port ?? 554),
        path: String(camera.path ?? '/stream1'),
        login,
        password: '',
        description: String(camera.description ?? ''),
        enabled: camera.enabled,
      },
      isLoading: false,
      isReady: true,
      loadError: null,
      submitError: null,
    })
  }
}
