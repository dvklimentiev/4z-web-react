export const cameraEmulatorConfig = Object.freeze({
  enabled:
    import.meta.env.DEV &&
    import.meta.env.VITE_CAMERA_PREVIEW_EMULATOR === 'true',

  nodeUid: import.meta.env.VITE_CAMERA_EMULATOR_NODE_UID?.trim() ?? '',

  cameraName: import.meta.env.VITE_CAMERA_EMULATOR_CAMERA?.trim() ?? '',
})

const turnUsername = import.meta.env.VITE_CAMERA_TURN_USERNAME?.trim() ?? ''

const turnCredential = import.meta.env.VITE_CAMERA_TURN_CREDENTIAL ?? ''

export const cameraPreviewIceServers = cameraEmulatorConfig.enabled
  ? [
      { urls: 'stun:rtc.4zd.webtm.ru:3478' },

      ...(turnUsername && turnCredential
        ? [
            {
              urls: [
                'turn:rtc.4zd.webtm.ru:3478?transport=udp',
                'turn:rtc.4zd.webtm.ru:3478?transport=tcp',
              ],
              username: turnUsername,
              credential: turnCredential,
            },
          ]
        : []),
    ]
  : []
