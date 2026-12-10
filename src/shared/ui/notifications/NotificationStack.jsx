import { useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from '../../lib/localization'
import statusSuccessIcon from '../../../assets/global/status-success.svg'
import statusErrorIcon from '../../../assets/global/status-error.svg'
import { notificationStore } from './notificationStore'
import './notifications.css'

export default function NotificationStack({ children }) {
  const { t } = useTranslation()

  const notifications = useSyncExternalStore(
    notificationStore.subscribe,
    notificationStore.getSnapshot,
  )

  return createPortal(
    <div className="notification-stack">
      {children}

      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="connection-notice app-notification"
          data-closing={notification.isClosing ? 'true' : 'false'}
          data-state={notification.type === 'error' ? 'failed' : 'success'}
          role={notification.type === 'error' ? 'alert' : 'status'}
          aria-atomic="true"
        >
          <span className="connection-notice__icon" aria-hidden="true">
            <img
              src={
                notification.type === 'error'
                  ? statusErrorIcon
                  : statusSuccessIcon
              }
              width="40"
              height="40"
              alt=""
            />
          </span>

          <div className="connection-notice__content">
            <p className="connection-notice__title">
              {t(notification.messageKey)}
            </p>

            {notification.description && (
              <p className="connection-notice__description">
                {notification.description}
              </p>
            )}
          </div>

          <button
            className="app-notification__close"
            type="button"
            aria-label={t('common.actions.close')}
            onClick={() => notificationStore.dismiss(notification.id)}
            disabled={notification.isClosing}
          >
            ×
          </button>
        </div>
      ))}
    </div>,
    document.body,
  )
}
