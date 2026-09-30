function createRTCError(code, message) {
  const error = new Error(message)
  error.code = code
  return error
}

export default class CameraRTCSession {
  constructor({ iceServers, onStream, onState, iceTimeoutMs = 30000 }) {
    if (!Array.isArray(iceServers)) {
      throw new Error('ICE servers must be an array.')
    }

    if (typeof onStream !== 'function' || typeof onState !== 'function') {
      throw new Error('RTC session callbacks are required.')
    }

    if (!Number.isFinite(iceTimeoutMs) || iceTimeoutMs <= 0) {
      throw new Error('Invalid ICE gathering timeout.')
    }

    this.iceServers = iceServers
    this.onStream = onStream
    this.onState = onState
    this.iceTimeoutMs = iceTimeoutMs

    this.pc = null
    this.remoteStream = null
    this.isClosed = false

    this.remoteDescriptionReady = false
    this.pendingCandidates = []
    this.candidateChain = Promise.resolve()
    this.cancelIceWait = null
  }

  isCurrent(pc) {
    return !this.isClosed && this.pc === pc
  }

  assertCurrent(pc) {
    if (!this.isCurrent(pc)) {
      throw createRTCError('cancelled', 'RTC session was stopped.')
    }
  }

  async createAnswer(offerSdp) {
    if (this.isClosed) {
      throw createRTCError('cancelled', 'RTC session was stopped.')
    }

    if (this.pc) {
      throw createRTCError(
        'unexpectedOffer',
        'This RTC session already has a peer connection.',
      )
    }

    if (typeof offerSdp !== 'string' || !offerSdp.trim()) {
      throw createRTCError('format', 'Offer SDP is missing.')
    }

    if (
      typeof RTCPeerConnection === 'undefined' ||
      typeof MediaStream === 'undefined'
    ) {
      throw createRTCError(
        'unsupported',
        'WebRTC is not available in this browser.',
      )
    }

    try {
      const pc = new RTCPeerConnection({
        iceServers: this.iceServers,
      })

      this.pc = pc
      this.remoteStream = new MediaStream()

      pc.ontrack = (event) => {
        if (!this.isCurrent(pc) || event.track.kind !== 'video') {
          return
        }

        const alreadyAdded = this.remoteStream
          .getTracks()
          .some((track) => track.id === event.track.id)

        if (!alreadyAdded) {
          this.remoteStream.addTrack(event.track)
        }

        this.onStream(this.remoteStream)
      }

      const notifyState = () => {
        if (!this.isCurrent(pc)) {
          return
        }

        this.onState({
          connectionState: pc.connectionState,
          iceConnectionState: pc.iceConnectionState,
        })
      }

      pc.onconnectionstatechange = notifyState
      pc.oniceconnectionstatechange = notifyState

      // Как в эмуляторе: только принимаем видео.
      pc.addTransceiver('video', { direction: 'recvonly' })

      await pc.setRemoteDescription({
        type: 'offer',
        sdp: offerSdp,
      })

      this.assertCurrent(pc)

      // Другие виды медиа для предпросмотра не принимаем.
      pc.getTransceivers().forEach((transceiver) => {
        transceiver.direction =
          transceiver.receiver.track.kind === 'video' ? 'recvonly' : 'inactive'
      })

      this.remoteDescriptionReady = true

      const candidates = this.pendingCandidates.splice(0)

      await Promise.all(
        candidates.map((candidate) => this.addCandidate(candidate)),
      )

      this.assertCurrent(pc)

      const answer = await pc.createAnswer()
      this.assertCurrent(pc)

      await pc.setLocalDescription(answer)
      this.assertCurrent(pc)

      // Режим эмулятора: отправляем кандидаты внутри SDP.
      await this.waitForIceGathering(pc)
      this.assertCurrent(pc)

      const sdp = pc.localDescription?.sdp

      if (typeof sdp !== 'string' || !sdp.trim()) {
        throw createRTCError('format', 'Answer SDP is missing.')
      }

      return sdp
    } catch (error) {
      this.close()
      throw error
    }
  }

  async addCandidate(candidate) {
    if (this.isClosed) {
      throw createRTCError('cancelled', 'RTC session was stopped.')
    }

    // null обозначает завершение передачи кандидатов.
    if (
      candidate !== null &&
      (!candidate ||
        typeof candidate !== 'object' ||
        typeof candidate.candidate !== 'string')
    ) {
      throw createRTCError('format', 'Invalid ICE candidate.')
    }

    const value = candidate === null ? null : { ...candidate }

    if (!this.remoteDescriptionReady) {
      if (this.pendingCandidates.length >= 256) {
        throw createRTCError(
          'candidateOverflow',
          'Too many pending ICE candidates.',
        )
      }

      this.pendingCandidates.push(value)
      return
    }

    const pc = this.pc

    // Применяем кандидаты последовательно.
    const task = this.candidateChain.then(async () => {
      this.assertCurrent(pc)
      await pc.addIceCandidate(value)
      this.assertCurrent(pc)
    })

    // Ошибка возвращается вызывающему коду через task.
    // Саму очередь не оставляем в rejected-состоянии.
    this.candidateChain = task.catch(() => {})

    await task
  }

  waitForIceGathering(pc) {
    this.assertCurrent(pc)

    if (pc.iceGatheringState === 'complete') {
      return Promise.resolve()
    }

    return new Promise((resolve, reject) => {
      let settled = false
      let timeoutId

      const finish = (error) => {
        if (settled) {
          return
        }

        settled = true
        clearTimeout(timeoutId)

        pc.removeEventListener('icegatheringstatechange', check)

        if (this.cancelIceWait === cancel) {
          this.cancelIceWait = null
        }

        if (error) {
          reject(error)
        } else {
          resolve()
        }
      }

      const cancel = () => {
        finish(createRTCError('cancelled', 'RTC session was stopped.'))
      }

      const check = () => {
        if (!this.isCurrent(pc)) {
          cancel()
          return
        }

        if (pc.iceGatheringState === 'complete') {
          finish()
        }
      }

      this.cancelIceWait = cancel

      pc.addEventListener('icegatheringstatechange', check)

      timeoutId = setTimeout(() => {
        finish(createRTCError('iceTimeout', 'ICE gathering timed out.'))
      }, this.iceTimeoutMs)

      check()
    })
  }

  close() {
    if (this.isClosed) {
      return
    }

    this.isClosed = true
    this.cancelIceWait?.()

    const pc = this.pc
    this.pc = null

    if (pc) {
      pc.ontrack = null
      pc.onconnectionstatechange = null
      pc.oniceconnectionstatechange = null

      pc.getReceivers().forEach((receiver) => {
        receiver.track?.stop()
      })

      pc.close()
    }

    this.remoteStream?.getTracks().forEach((track) => {
      track.stop()
    })

    this.remoteStream = null
    this.pendingCandidates = []
    this.remoteDescriptionReady = false
  }
}
