import { useEffect, useState } from 'react'
import { subscribeWsConnection } from '../../../shared/api/wsClient'
import { wssConnection } from '../../../legacy/core/networkLayer/wss/index.js'
import '../../../app/guards/sessionGuard.css'
import statusSuccessIcon from '../../../assets/global/status-success.svg'

export default function AuthConnectionNotice() {
  const [isConnected, setIsConnected] = useState(
    () => wssConnection.isAvailable,
  )

  useEffect(() => {
    return subscribeWsConnection((state) => {
      setIsConnected(state === 'open')
    })
  }, [])

  return (
    <div
      className="connection-notice"
      data-state={isConnected ? 'stable' : 'reconnecting'}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="connection-notice__icon" aria-hidden="true">
        {isConnected ? (
          <img src={statusSuccessIcon} width="40" height="40" alt="" />
        ) : (
          <span className="connection-notice__spinner" />
        )}
      </span>

      <div className="connection-notice__content">
        <p className="connection-notice__title">
          {isConnected ? 'Подключение стабильно' : 'Восстанавливаем соединение'}
        </p>

        <p className="connection-notice__description">
          {isConnected
            ? 'Соединение с сервером установлено.'
            : 'Подключаемся к серверу автоматически.'}
        </p>
      </div>
    </div>
  )
}
