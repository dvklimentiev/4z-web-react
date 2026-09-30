import CameraRTCSession from '../../../model/webrtc/CameraRTCSession'

// В пределах этой вкладки приложения разрешаем один предпросмотр.
let activePresenter = null

function isValidUserAddress(address) {
  if (address?.type !== 'USER') {
    return false
  }

  const uid = address.uid

  return (
    (typeof uid === 'string' && uid.trim().length > 0) ||
    (Number.isSafeInteger(uid) && uid > 0)
  )
}

function sameAddress(first, second) {
  return (
    first?.type === second?.type &&
    first?.uid !== null &&
    first?.uid !== undefined &&
    String(first.uid) === String(second?.uid)
  )
}

export default class CameraPreviewPresenter {
  constructor({ manager, signaling, iceServers }) {
    this.manager = manager
    this.signaling = signaling
    this.iceServers = iceServers
    this.call = null
  }

  isCurrent(call) {
    return this.call === call
  }

  start({ from, targetUid, camera }) {
    if (this.call) {
      return
    }

    if (activePresenter && activePresenter !== this) {
      this.manager.patch({
        status: 'error',
        stream: null,
        errorCode: 'busy',
      })
      return
    }

    if (
      !isValidUserAddress(from) ||
      typeof targetUid !== 'string' ||
      !targetUid.trim() ||
      typeof camera !== 'string' ||
      !camera.trim()
    ) {
      this.manager.patch({
        status: 'error',
        stream: null,
        errorCode: 'context',
      })
      return
    }

    const call = {
      from: { type: 'USER', uid: from.uid },
      target: { type: 'NODE', uid: targetUid.trim() },
      camera,
      session: null,
      offerReceived: false,
      unsubscribers: [],
      phaseTimer: null,
      disconnectTimer: null,
    }

    this.call = call
    activePresenter = this

    this.manager.patch({
      status: 'inviting',
      stream: null,
      errorCode: null,
    })

    try {
      call.session = new CameraRTCSession({
        iceServers: this.iceServers,

        onStream: (stream) => {
          if (this.isCurrent(call)) {
            this.manager.patch({ stream })
          }
        },

        onState: (state) => {
          this.handleRTCState(call, state)
        },
      })

      this.keepSubscription(
        call,
        this.signaling.subscribeOffer((signal) => {
          void this.handleOffer(call, signal)
        }),
      )

      this.keepSubscription(
        call,
        this.signaling.subscribeCandidate((signal) => {
          void this.handleCandidate(call, signal)
        }),
      )

      this.keepSubscription(
        call,
        this.signaling.subscribeConnection((state) => {
          if (state !== 'open') {
            this.fail(call, 'connection')
          }
        }),
      )

      // Проверка соединения может вызвать fail сразу при подписке.
      if (!this.isCurrent(call)) {
        return
      }

      this.setPhaseTimeout(call, 60000, 'offerTimeout')

      this.signaling.invite(
        {
          from: call.from,
          target: call.target,
          camera: call.camera,
        },
        (error) => {
          if (error) {
            this.fail(call, error.code ?? 'signaling')
          }
        },
      )
    } catch (error) {
      this.fail(call, error.code ?? 'start')
    }
  }

  keepSubscription(call, unsubscribe) {
    if (this.isCurrent(call)) {
      call.unsubscribers.push(unsubscribe)
    } else {
      unsubscribe()
    }
  }

  matchesSignal(call, signal) {
    return (
      this.isCurrent(call) &&
      sameAddress(signal?.from, call.target) &&
      sameAddress(signal?.target, call.from)
    )
  }

  async handleOffer(call, signal) {
    if (
      !this.matchesSignal(call, signal) ||
      signal.camera !== call.camera ||
      call.offerReceived
    ) {
      return
    }

    call.offerReceived = true

    clearTimeout(call.phaseTimer)
    call.phaseTimer = null

    this.manager.patch({ status: 'negotiating' })
    this.setPhaseTimeout(call, 45000, 'negotiationTimeout')

    try {
      const sdp = await call.session.createAnswer(signal.sdp)

      if (!this.isCurrent(call)) {
        return
      }

      this.manager.patch({ status: 'connecting' })
      this.setPhaseTimeout(call, 30000, 'videoTimeout')

      this.signaling.answer(
        {
          from: call.from,
          target: call.target,
          sdp,
        },
        (error) => {
          if (error) {
            this.fail(call, error.code ?? 'signaling')
          }
        },
      )
    } catch (error) {
      this.fail(call, error.code ?? 'rtc')
    }
  }

  async handleCandidate(call, signal) {
    if (!this.matchesSignal(call, signal)) {
      return
    }

    try {
      await call.session.addCandidate(signal.candidate)
    } catch (error) {
      this.fail(call, error.code ?? 'candidate')
    }
  }

  handleRTCState(call, { connectionState, iceConnectionState }) {
    if (!this.isCurrent(call)) {
      return
    }

    if (
      connectionState === 'failed' ||
      connectionState === 'closed' ||
      iceConnectionState === 'failed' ||
      iceConnectionState === 'closed'
    ) {
      this.fail(call, 'rtcConnection')
      return
    }

    const disconnected =
      connectionState === 'disconnected' ||
      iceConnectionState === 'disconnected'

    if (disconnected) {
      // Краткий сетевой сбой не обрывает просмотр немедленно.
      if (call.disconnectTimer === null) {
        call.disconnectTimer = setTimeout(() => {
          this.fail(call, 'rtcDisconnected')
        }, 5000)
      }

      return
    }

    clearTimeout(call.disconnectTimer)
    call.disconnectTimer = null
  }

  setPhaseTimeout(call, milliseconds, errorCode) {
    clearTimeout(call.phaseTimer)

    call.phaseTimer = setTimeout(() => {
      this.fail(call, errorCode)
    }, milliseconds)
  }

  markPlaying(stream) {
    const call = this.call

    if (!call || !stream || this.manager.getState().stream !== stream) {
      return
    }

    clearTimeout(call.phaseTimer)
    call.phaseTimer = null

    this.manager.patch({
      status: 'playing',
      errorCode: null,
    })
  }

  markPlaybackBlocked(stream) {
    const call = this.call

    if (!call || !stream || this.manager.getState().stream !== stream) {
      return
    }

    clearTimeout(call.phaseTimer)
    call.phaseTimer = null

    this.manager.patch({
      status: 'playbackBlocked',
      errorCode: null,
    })
  }

  resumePlayback(stream) {
    const call = this.call

    if (!call || !stream || this.manager.getState().stream !== stream) {
      return
    }

    this.manager.patch({
      status: 'connecting',
      errorCode: null,
    })

    this.setPhaseTimeout(call, 30000, 'videoTimeout')
  }

  reportPlaybackError(stream) {
    if (this.call && stream && this.manager.getState().stream === stream) {
      this.fail(this.call, 'playback')
    }
  }

  fail(call, errorCode) {
    if (!this.isCurrent(call)) {
      return
    }

    this.release()

    this.manager.patch({
      status: 'error',
      stream: null,
      errorCode: String(errorCode),
    })
  }

  stop() {
    this.release()

    this.manager.patch({
      status: 'idle',
      stream: null,
      errorCode: null,
    })
  }

  release() {
    const call = this.call
    this.call = null

    if (activePresenter === this) {
      activePresenter = null
    }

    if (!call) {
      return
    }

    clearTimeout(call.phaseTimer)
    clearTimeout(call.disconnectTimer)

    call.unsubscribers.forEach((unsubscribe) => unsubscribe())
    call.unsubscribers = []

    call.session?.close()
  }
}
