// import { useCallback, useEffect, useRef } from 'react'
// import { useTranslation } from '../../../../../shared/lib/localization'
// import { cameraEmulatorConfig } from '../../../model/config/cameraPreviewConfig'
// import useCameraPreview from './useCameraPreview'
// import './cameraPreview.css'

// export default function CameraPreview({
//   cameraId,
//   equipmentUid,
//   disabled = false,
// }) {
//   const { t } = useTranslation()
//   const videoRef = useRef(null)

//   const { state, presenter, start, stop } = useCameraPreview({
//     disabled,
//   })

//   const isEmulator = cameraEmulatorConfig.enabled
//   const targetUid = isEmulator ? cameraEmulatorConfig.nodeUid : equipmentUid

//   const hasTargetUid =
//     typeof targetUid === 'string' && targetUid.trim().length > 0

//   const hasEmulatorConfig =
//     hasTargetUid && cameraEmulatorConfig.cameraName.length > 0

//   const isActive = state.status !== 'idle' && state.status !== 'error'

//   const canStart = isEmulator && hasEmulatorConfig && !disabled

//   const playVideo = useCallback(
//     async (video, stream) => {
//       try {
//         await video.play()
//       } catch (error) {
//         // Поток уже сменился или компонент завершает просмотр.
//         if (video.srcObject !== stream) {
//           return
//         }

//         if (error.name === 'AbortError') {
//           return
//         }

//         if (error.name === 'NotAllowedError') {
//           presenter.markPlaybackBlocked(stream)
//         } else {
//           presenter.reportPlaybackError(stream)
//         }
//       }
//     },
//     [presenter],
//   )

//   useEffect(() => {
//     const video = videoRef.current
//     const stream = state.stream

//     if (!video || !stream) {
//       return
//     }

//     const handlePlaying = () => {
//       if (video.srcObject === stream) {
//         presenter.markPlaying(stream)
//       }
//     }

//     const handleError = () => {
//       if (video.srcObject === stream) {
//         presenter.reportPlaybackError(stream)
//       }
//     }

//     video.addEventListener('playing', handlePlaying)
//     video.addEventListener('error', handleError)

//     video.muted = true
//     video.srcObject = stream

//     void playVideo(video, stream)

//     return () => {
//       video.removeEventListener('playing', handlePlaying)
//       video.removeEventListener('error', handleError)

//       if (video.srcObject === stream) {
//         video.pause()
//         video.srcObject = null
//       }
//     }
//   }, [state.stream, presenter, playVideo])

//   function handleResumePlayback() {
//     const video = videoRef.current
//     const stream = state.stream

//     if (!video || !stream || video.srcObject !== stream) {
//       return
//     }

//     presenter.resumePlayback(stream)
//     void playVideo(video, stream)
//   }

//   let messageKey = 'cameras.form.previewUnavailable'

//   if (isEmulator) {
//     messageKey = hasEmulatorConfig
//       ? `cameras.preview.status.${state.status}`
//       : 'cameras.form.emulatorInvalidConfig'
//   } else if (cameraId === null) {
//     messageKey = 'cameras.form.previewCreate'
//   } else if (!hasTargetUid) {
//     messageKey = 'cameras.form.previewMissingEquipmentUid'
//   }

//   const message =
//     state.status === 'error'
//       ? t('cameras.preview.error', {
//           code: state.errorCode,
//         })
//       : t(messageKey)

//   return (
//     <section className="camera-preview">
//       <h3>{t('cameras.form.preview')}</h3>

//       {isEmulator && (
//         <div className="camera-preview__notice">
//           <strong>{t('cameras.form.emulatorTitle')}</strong>

//           <p>{t('cameras.form.emulatorHint')}</p>

//           {hasEmulatorConfig && (
//             <p>
//               {t('cameras.form.emulatorTarget', {
//                 uid: targetUid,
//                 camera: cameraEmulatorConfig.cameraName,
//               })}
//             </p>
//           )}
//         </div>
//       )}

//       <div className="camera-preview__screen">
//         <video
//           ref={videoRef}
//           className="camera-preview__video"
//           autoPlay
//           playsInline
//           muted
//           aria-label={t('cameras.form.preview')}
//         />

//         {state.status !== 'playing' && (
//           <div className="camera-preview__overlay" role="status">
//             <p>{message}</p>
//           </div>
//         )}
//       </div>

//       <div className="camera-preview__actions">
//         <button
//           type="button"
//           onClick={isActive ? stop : start}
//           disabled={!isActive && !canStart}
//         >
//           {t(isActive ? 'cameras.preview.stop' : 'cameras.form.call')}
//         </button>

//         {state.status === 'playbackBlocked' && (
//           <button
//             type="button"
//             onClick={handleResumePlayback}
//             disabled={disabled}
//           >
//             {t('cameras.preview.play')}
//           </button>
//         )}
//       </div>
//     </section>
//   )
// }

import { useTranslation } from '../../../../../shared/lib/localization'
import './cameraPreview.css'

export default function CameraPreview() {
  const { t } = useTranslation()

  return (
    <section className="camera-preview">
      <h3>{t('cameras.form.preview')}</h3>
      <p className="camera-preview__notice" role="status">
        {t('cameras.form.previewUnavailable')}
      </p>
    </section>
  )
}
