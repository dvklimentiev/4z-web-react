import { useEffect, useMemo, useRef, useState } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import { useTranslation } from '../../../../../shared/lib/localization'
import MaintenanceRemoteAPI from '../../../model/remoteAPI'
import MaintenanceStatus from '../../../model/data/MaintenanceStatus'
import MaintenanceEditor from './MaintenanceEditor'
import useMaintenanceTypeNames from './useMaintenanceTypeNames'
import { readDate } from './maintenanceFilters'

export default function MaintenanceDetails({
  workId,
  typeId = null,
  unitId,
  isAdmin = false,
  onBack,
  onChanged,
}) {
  const { t, intlLocale } = useTranslation()
  const api = useMemo(() => new MaintenanceRemoteAPI(ajwsx), [])

  const heading = useRef(null)
  const mounted = useRef(false)
  const pending = useRef(false)

  const [revision, setRevision] = useState(0)
  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [statusUpdating, setStatusUpdating] = useState(false)
  const [mutationError, setMutationError] = useState('')
  const [result, setResult] = useState({
    key: null,
    item: null,
    error: null,
  })

  const isType = typeId !== null
  const recordId = isType ? typeId : workId
  const requestKey = JSON.stringify([
    recordId,
    isType,
    unitId,
    revision,
    isAdmin,
  ])

  const loading = result.key !== requestKey
  const item = loading ? null : result.item
  const error = loading ? null : result.error
  const typeNames = useMaintenanceTypeNames([isType ? null : item?.type])
  const allowed = !isType || isAdmin === true

  useEffect(() => {
    mounted.current = true
    heading.current?.focus()

    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    if (!allowed) return undefined

    let active = true
    const request = isType ? api.getType(recordId) : api.get(recordId)

    request
      .then((data) => {
        if ([true, 1, '1'].includes(data.deleted)) {
          throw Object.assign(new Error(''), {
            code: 'notFound',
          })
        }

        if (
          !(isType && data.unit == null) &&
          Number(data.unit) !== Number(unitId)
        ) {
          throw new Error('')
        }

        if (active) {
          setResult({
            key: requestKey,
            item: data,
            error: null,
          })
        }
      })
      .catch((error) => {
        if (active) {
          setResult({
            key: requestKey,
            item: null,
            error,
          })
        }
      })

    return () => {
      active = false
    }
  }, [api, recordId, isType, unitId, requestKey, allowed])

  async function changeStatus(status) {
    if (!item || isType || !allowed || pending.current) return

    if (!Object.values(MaintenanceStatus).includes(status)) return

    if ((item.status ?? MaintenanceStatus.UPCOMING) === status) return

    pending.current = true
    setStatusUpdating(true)
    setMutationError('')

    try {
      await api.update(recordId, { status })

      if (mounted.current) {
        setResult((current) =>
          current.key === requestKey && current.item
            ? {
                ...current,
                item: { ...current.item, status },
              }
            : current,
        )

        onChanged?.()
      }
    } catch (failure) {
      if (mounted.current) {
        setMutationError(
          Number(failure.code) === 404
            ? t('maintenance.manage.notFound')
            : failure.message || t('maintenance.create.failed'),
        )
      }
    } finally {
      pending.current = false

      if (mounted.current) {
        setStatusUpdating(false)
      }
    }
  }

  async function remove() {
    if (!item || !allowed || pending.current) return

    const messageKey = isType
      ? item.unit == null
        ? 'maintenance.manage.confirmSharedType'
        : 'maintenance.manage.confirmType'
      : 'maintenance.manage.confirmWork'

    if (!window.confirm(t(messageKey, { name: item.name }))) {
      return
    }

    pending.current = true
    setDeleting(true)
    setMutationError('')

    try {
      if (isType) {
        await api.removeType(recordId)
      } else {
        await api.remove(recordId)
      }

      if (mounted.current) {
        onChanged?.()
        onBack()
      }
    } catch (failure) {
      if (mounted.current) {
        setMutationError(
          failure.code === 'deleteNotConfirmed'
            ? t('maintenance.manage.deleteNotConfirmed')
            : failure.message || t('maintenance.manage.removeFailed'),
        )
      }
    } finally {
      pending.current = false

      if (mounted.current) setDeleting(false)
    }
  }

  function formatDate(value) {
    const date = readDate(value)

    if (!date) return '—'

    const dateOnly =
      typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)

    return new Intl.DateTimeFormat(intlLocale, {
      dateStyle: 'long',
      ...(dateOnly ? {} : { timeStyle: 'short' }),
    }).format(date)
  }

  if (!allowed) {
    return (
      <p className="maintenance-list__notice">
        {t('maintenance.manage.denied')}
      </p>
    )
  }

  if (editing && item) {
    return (
      <MaintenanceEditor
        kind={isType ? 'type' : 'work'}
        initialData={item}
        unitId={unitId}
        isAdmin={isAdmin}
        onCancel={() => setEditing(false)}
        onSuccess={() => {
          setEditing(false)
          setRevision((value) => value + 1)
          onChanged?.()
        }}
      />
    )
  }

  return (
    <section className="maintenance-list maintenance-details-view">
      <div className="maintenance-toolbar">
        <button
          type="button"
          className="maintenance-control"
          disabled={deleting || statusUpdating}
          onClick={onBack}
        >
          {t(
            isType
              ? 'maintenance.manage.backTypes'
              : 'maintenance.details.back',
          )}
        </button>

        <span>#{recordId}</span>

        {item && (
          <div className="maintenance-create__actions">
            <button
              type="button"
              className="maintenance-control"
              disabled={deleting || statusUpdating}
              onClick={() => {
                setMutationError('')
                setEditing(true)
              }}
            >
              {t('maintenance.manage.edit')}
            </button>

            <button
              type="button"
              className="maintenance-control maintenance-control--danger"
              disabled={deleting || statusUpdating}
              onClick={remove}
            >
              {t(
                deleting
                  ? 'maintenance.manage.removing'
                  : 'maintenance.manage.remove',
              )}
            </button>
          </div>
        )}
      </div>

      <h3 ref={heading} tabIndex={-1} className="maintenance-details__title">
        {t(
          isType
            ? 'maintenance.manage.typeDetails'
            : 'maintenance.details.title',
        )}
      </h3>

      {mutationError && (
        <p
          className="maintenance-list__notice maintenance-list__notice--error"
          role="alert"
        >
          {mutationError}
        </p>
      )}

      {loading ? (
        <p className="maintenance-list__notice" role="status">
          {t('maintenance.loading')}
        </p>
      ) : error ? (
        <div className="maintenance-list__notice">
          <p role="alert">
            {t(
              error.code === 'notFound' ||
                Number(error.code) === 404 ||
                (isType && Number(error.code) === 302)
                ? 'maintenance.manage.notFound'
                : 'maintenance.manage.loadFailed',
            )}
          </p>

          <button
            type="button"
            className="maintenance-control"
            onClick={() => setRevision((value) => value + 1)}
          >
            {t('maintenance.refresh')}
          </button>
        </div>
      ) : (
        item && (
          <article className="maintenance-details">
            <h2>{item.name || '—'}</h2>

            <dl className="maintenance-details__meta">
              {isType ? (
                <div>
                  <dt>{t('maintenance.manage.scope')}</dt>
                  <dd>
                    {t(
                      item.unit == null
                        ? 'maintenance.manage.shared'
                        : 'maintenance.manage.organization',
                    )}
                  </dd>
                </div>
              ) : (
                <>
                  <div>
                    <dt>{t('maintenance.create.type')}</dt>
                    <dd>
                      {typeNames[Number(item.type)] ||
                        t('maintenance.filters.typeFallback', {
                          id: item.type,
                        })}
                    </dd>
                  </div>

                  <div>
                    <dt>{t('maintenance.create.date')}</dt>
                    <dd>{formatDate(item.date)}</dd>
                  </div>

                  <div>
                    <dt>{t('maintenance.fields.status')}</dt>
                    <dd>
                      {item.status
                        ? t(`maintenance.statuses.${item.status}`)
                        : '—'}
                    </dd>
                  </div>
                </>
              )}
            </dl>

            {!isType && (
              <div
                className="maintenance-details__status-actions"
                role="group"
                aria-label={t('maintenance.fields.status')}
                aria-busy={statusUpdating}
              >
                {Object.values(MaintenanceStatus).map((status) => {
                  const isCurrent =
                    (item.status ?? MaintenanceStatus.UPCOMING) === status

                  return (
                    <button
                      key={status}
                      type="button"
                      className="maintenance-control maintenance-status-action"
                      data-status={status}
                      aria-pressed={isCurrent}
                      disabled={deleting || statusUpdating || isCurrent}
                      onClick={() => {
                        void changeStatus(status)
                      }}
                    >
                      {t(`maintenance.statuses.${status}`)}
                    </button>
                  )
                })}
              </div>
            )}

            <h3>{t('maintenance.create.description')}</h3>

            <p className="maintenance-details__description">
              {item.description || t('maintenance.details.noDescription')}
            </p>
          </article>
        )
      )}
    </section>
  )
}
