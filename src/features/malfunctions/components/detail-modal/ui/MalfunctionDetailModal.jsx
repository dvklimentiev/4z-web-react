import { useMemo } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import Modal from '../../../../../shared/ui/modal/Modal'
import useMalfunctionDetail from './useMalfunctionDetail'
import MalfunctionStateActions from '../../state-actions/ui/MalfunctionStateActions'
import './malfunctionDetailModal.css'

const STATE_KEYS = {
  DETECTED: 'malfunctions.states.detected',
  IN_PROGRESS: 'malfunctions.states.inProgress',
  RESOLVED: 'malfunctions.states.resolved',
  CLOSED: 'malfunctions.states.closed',
}

const DETAIL_FIELDS = [
  'id',
  'name',
  'description',
  'type',
  'level',
  'state',
  'date',
  'unit',
  'part',
  'component',
  'parent',
  'source',
  'message',
]

function formatDefaultValue(value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  if (typeof value === 'object') {
    return JSON.stringify(value, null, 2)
  }

  return String(value)
}

export default function MalfunctionDetailModal({
  isOpen,
  malfunctionId,
  unitName,
  equipmentName,
  onStateChange,
  onClose,
}) {
  const { intlLocale, t } = useTranslation()

  const {
    item,
    malfunctionType,
    isLoading,
    error,
    isStateUpdating,
    stateUpdateError,
    updateState,
  } = useMalfunctionDetail({
    isOpen,
    malfunctionId,
  })

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(intlLocale, {
        dateStyle: 'long',
        timeStyle: 'short',
      }),
    [intlLocale],
  )

  function formatDate(value) {
    if (!value) {
      return '—'
    }

    const date = value instanceof Date ? value : new Date(value)

    return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date)
  }

  function formatLevel(value) {
    const level = Number(value)

    return Number.isInteger(level) && level >= 0 && level <= 9 ? level + 1 : '—'
  }

  function formatNamedValue(name, fallbackValue) {
    const normalizedName = typeof name === 'string' ? name.trim() : ''

    return normalizedName || formatDefaultValue(fallbackValue)
  }

  function formatState(value) {
    const translationKey = STATE_KEYS[value]

    return translationKey ? t(translationKey) : formatDefaultValue(value)
  }

  function formatFieldValue(field, value) {
    if (field === 'unit') {
      return formatNamedValue(unitName, value)
    }

    if (field === 'part') {
      return formatNamedValue(equipmentName, value)
    }

    if (field === 'type') {
      return formatNamedValue(malfunctionType?.name, value)
    }

    if (field === 'date') {
      return formatDate(value)
    }

    if (field === 'level') {
      return formatLevel(value)
    }

    if (field === 'state') {
      return formatState(value)
    }

    return formatDefaultValue(value)
  }

  async function handleStateChange(nextState) {
    const isUpdated = await updateState(nextState)

    if (isUpdated) {
      onStateChange?.(item.id, nextState)
    }
  }

  const errorText = error?.message || t('malfunctions.errors.detailLoad')

  const stateUpdateErrorText =
    stateUpdateError?.message ||
    t(
      stateUpdateError?.code === 'stateInvalid'
        ? 'malfunctions.errors.stateInvalid'
        : 'malfunctions.errors.stateUpdate',
    )

  return (
    <Modal
      isOpen={isOpen}
      overlayClassName="malfunction-detail-modal__overlay"
      title={t('malfunctions.detail.title', {
        id: item?.id ?? malfunctionId ?? '',
      })}
      size="lg"
      onClose={onClose}
    >
      {isLoading && (
        <p className="malfunction-detail-modal__message" role="status">
          {t('malfunctions.detail.loading')}
        </p>
      )}

      {!isLoading && error && (
        <p
          className="malfunction-detail-modal__message malfunction-detail-modal__message--error"
          role="alert"
        >
          {errorText}
        </p>
      )}

      {!isLoading && !error && item && (
        <>
          <dl className="malfunction-detail-modal__fields">
            {DETAIL_FIELDS.map((field) => (
              <div className="malfunction-detail-modal__row" key={field}>
                <dt>{t(`malfunctions.detail.fields.${field}`)}</dt>

                <dd>
                  {field === 'message' &&
                  item[field] &&
                  typeof item[field] === 'object' ? (
                    <pre className="malfunction-detail-modal__json">
                      {formatFieldValue(field, item[field])}
                    </pre>
                  ) : (
                    formatFieldValue(field, item[field])
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {stateUpdateError && (
            <p
              className="malfunction-detail-modal__message malfunction-detail-modal__message--error"
              role="alert"
            >
              {stateUpdateErrorText}
            </p>
          )}

          <div className="malfunction-detail-modal__actions">
            <MalfunctionStateActions
              currentState={item.state}
              isUpdating={isStateUpdating}
              onChange={handleStateChange}
            />
          </div>
        </>
      )}
    </Modal>
  )
}
