import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Loader from '../../shared/ui/loader/Loader'
import { wssConnection } from '../../legacy/core/networkLayer/wss/index.js'
import {
  setWsRequestPreparation,
  subscribeWsConnection,
} from '../../shared/api/wsClient'
import {
  restoreUserSession,
  restoreAdminSession,
} from '../../features/auth/model/authSession'
import {
  getAuthData,
  getAdminAuthData,
} from '../../features/auth/model/authStorage'
import { isConnectionAuthenticated } from '../../features/auth/model/authConnection'
import {
  getAuthUserId,
  getAuthUnitId,
} from '../../features/auth/model/authSelectors'
import AccessDirectoriesProvider from '../../features/access/ui/AccessDirectoriesProvider'
import NotificationStack from '../../shared/ui/notifications/NotificationStack'

import './sessionGuard.css'

const SESSION_CONFIG = {
  user: { restore: restoreUserSession, read: getAuthData },
  admin: { restore: restoreAdminSession, read: getAdminAuthData },
}

function sessionError(code, message) {
  const error = new Error(message)
  error.code = code
  return error
}

export default function SessionGuard({ mode }) {
  const [status, setStatus] = useState('checking')
  const [hasSession, setHasSession] = useState(false)
  const [retryIndex, setRetryIndex] = useState(0)
  const [directoriesSessionKey, setDirectoriesSessionKey] = useState(null)
  const config = SESSION_CONFIG[mode]

  useEffect(() => {
    let active = true
    let generation = 0
    let pending = null
    const expectedLogin = config.read()?.login

    function isReady() {
      return Boolean(
        expectedLogin &&
        config.read()?.login === expectedLogin &&
        isConnectionAuthenticated(wssConnection.socket, mode, expectedLogin),
      )
    }

    function restore() {
      const previous = pending
      const currentGeneration = ++generation
      const socket = wssConnection.socket

      setStatus('checking')

      pending = (async () => {
        if (previous) {
          await previous
        }

        if (
          !active ||
          generation !== currentGeneration ||
          socket !== wssConnection.socket
        ) {
          return false
        }

        return config.restore()
      })().catch((error) => {
        console.error('Session recovery failed:', error)
        return false
      })

      pending.then((restored) => {
        if (!active || generation !== currentGeneration) {
          return
        }

        if (restored && isReady()) {
          const authData = config.read()

          setDirectoriesSessionKey(
            JSON.stringify([
              mode,
              authData.login,
              String(getAuthUserId(authData) ?? ''),
              String(getAuthUnitId(authData) ?? ''),
            ]),
          )

          setHasSession(true)
          setStatus('authenticated')
        } else {
          setStatus(config.read()?.login ? 'failed' : 'guest')
        }
      })
    }

    setWsRequestPreparation(async () => {
      const currentGeneration = generation
      const socket = wssConnection.socket
      const restored = await pending

      if (
        !active ||
        generation !== currentGeneration ||
        socket !== wssConnection.socket
      ) {
        throw sessionError(
          'REQUEST_CANCELLED',
          'Соединение или раздел изменились',
        )
      }

      if (!restored || !isReady()) {
        throw sessionError('SESSION_NOT_READY', 'Сессия ещё не восстановлена')
      }
    })

    const unsubscribe = subscribeWsConnection((state) => {
      if (!active) {
        return
      }

      if (!expectedLogin) {
        setStatus('guest')
        return
      }

      if (state === 'open') {
        restore()
      } else {
        generation += 1
        setStatus('reconnecting')
      }
    })

    return () => {
      active = false
      generation += 1
      unsubscribe()
      setWsRequestPreparation(null)
    }
  }, [config, mode, retryIndex])

  if (status === 'guest') {
    return <Navigate to="/auth" replace />
  }

  if (!hasSession && status !== 'failed') {
    return <Loader />
  }

  return (
    <>
      {hasSession && directoriesSessionKey !== null && (
        <AccessDirectoriesProvider key={directoriesSessionKey}>
          <Outlet />
        </AccessDirectoriesProvider>
      )}
      <NotificationStack>
        {status !== 'authenticated' && (
          <div
            className="connection-notice"
            data-state={status}
            role="status"
            aria-atomic="true"
          >
            <span className="connection-notice__icon" aria-hidden="true">
              {status === 'failed' ? (
                '!'
              ) : (
                <span className="connection-notice__spinner" />
              )}
            </span>

            <div className="connection-notice__content">
              <p className="connection-notice__title">
                {status === 'failed'
                  ? 'Не удалось подключиться'
                  : status === 'reconnecting'
                    ? 'Восстанавливаем соединение'
                    : 'Восстанавливаем вход'}
              </p>

              <p className="connection-notice__description">
                {status === 'failed'
                  ? 'Проверьте сеть и попробуйте ещё раз.'
                  : status === 'reconnecting'
                    ? 'Подключаемся к серверу автоматически.'
                    : 'Соединение установлено. Подождите немного.'}
              </p>

              {status === 'failed' && (
                <button
                  type="button"
                  className="connection-notice__retry"
                  onClick={() => setRetryIndex((value) => value + 1)}
                >
                  Повторить подключение
                </button>
              )}
            </div>
          </div>
        )}
      </NotificationStack>
    </>
  )
}
