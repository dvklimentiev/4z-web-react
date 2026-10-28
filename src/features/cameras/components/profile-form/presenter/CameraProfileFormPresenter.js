import CameraProfileJSONEncoder from '../../../model/coder/CameraProfileJSONEncoder'

function errorCode(error, fallback) {
  return error?.code === null || error?.code === undefined
    ? fallback
    : String(error.code)
}

function contextError() {
  const error = new Error('Invalid camera context.')
  error.code = 'context'
  return error
}

export default class CameraProfileFormPresenter {
  constructor({ manager, camerasManager, cameraId, equipmentId, unitId }) {
    this.manager = manager
    this.camerasManager = camerasManager
    this.cameraId = cameraId
    this.equipmentId = equipmentId
    this.unitId = unitId
    this.requestId = 0
  }

  getContext() {
    const equipment = Number(this.equipmentId)
    const unit = Number(this.unitId)

    if (
      !Number.isSafeInteger(equipment) ||
      equipment <= 0 ||
      !Number.isSafeInteger(unit) ||
      unit <= 0
    ) {
      throw contextError()
    }

    return { equipment, unit }
  }

  changeField(name, value) {
    this.manager.changeField(name, value)
  }

  load() {
    if (this.manager.getState().isSaving) {
      return
    }

    const requestId = ++this.requestId

    this.manager.patch({
      isLoading: true,
      isReady: false,
      loadError: null,
    })

    const fail = (error) => {
      if (requestId !== this.requestId) {
        return
      }

      this.manager.patch({
        isLoading: false,
        isReady: false,
        loadError: errorCode(error, 'load'),
      })
    }

    try {
      const { equipment, unit } = this.getContext()

      if (this.cameraId === null) {
        this.manager.patch({
          isLoading: false,
          isReady: true,
        })
        return
      }

      this.camerasManager.get(this.cameraId, (error, profile) => {
        if (requestId !== this.requestId) {
          return
        }

        if (error) {
          fail(error)
          return
        }

        if (
          profile.camera.equipmentId !== equipment ||
          profile.camera.unitId !== unit
        ) {
          fail(contextError())
          return
        }

        this.manager.setProfile(profile)
      })
    } catch (error) {
      fail(error)
    }
  }

  submit(onSaved) {
    const state = this.manager.getState()

    if (state.isLoading || state.isSaving || !state.isReady) {
      return
    }

    let attributes

    try {
      const context = this.getContext()
      attributes = CameraProfileJSONEncoder.encode(state.form)

      if (this.cameraId === null) {
        attributes = { ...attributes, ...context }
      }
    } catch (error) {
      this.manager.patch({
        submitError: errorCode(error, 'save'),
      })
      return
    }

    const requestId = ++this.requestId
    let settled = false

    this.manager.patch({
      isSaving: true,
      submitError: null,
    })

    const complete = (error, result) => {
      if (settled || requestId !== this.requestId) {
        return
      }

      settled = true

      if (error) {
        this.manager.patch({
          isSaving: false,
          submitError: errorCode(error, 'save'),
        })
        return
      }

      this.manager.patch({
        isSaving: false,
        isReady: false,
        form: {
          ...this.manager.getState().form,
          password: '',
        },
      })

      onSaved(this.cameraId === null ? result : this.cameraId)
    }

    try {
      if (this.cameraId === null) {
        this.camerasManager.create(attributes, complete)
      } else {
        this.camerasManager.update(this.cameraId, attributes, complete)
      }
    } catch (error) {
      // Ошибка обработчика UI не должна выглядеть как ошибка API.
      if (settled) {
        throw error
      }

      complete(error, null)
    }
  }

  cancel() {
    this.requestId += 1
  }
}
