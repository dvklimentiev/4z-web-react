import { useState } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import backIcon from '../../../../../assets/global/back.svg'
import useCameraList from './useCameraList'
import CameraCard from './CameraCard'
import CameraListFilters from './CameraListFilters'
import CameraProfileModal from '../../profile-form/ui/CameraProfileModal'
import './cameraList.css'

const ERROR_KEYS = {
  context: 'cameras.errors.context',
  connection: 'cameras.errors.connection',
  timeout: 'cameras.errors.timeout',
  format: 'cameras.errors.format',
  load: 'cameras.errors.load',
  1202: 'cameras.errors.unauthorized',
}

export default function CameraList({
  camerasManager,
  equipmentId,
  equipmentUid,
  unitId,
}) {
  const { t } = useTranslation()
  const [direction, setDirection] = useState(null)
  const [outgoingPage, setOutgoingPage] = useState(null)
  const [editor, setEditor] = useState(null)

  const {
    items,
    isLoading,
    hasLoaded,
    error,
    page,
    refresh,
    nextPage,
    previousPage,
    search,
    enabled,
    applyFilters,
  } = useCameraList({
    camerasManager,
    equipmentId,
    unitId,
  })
  const isAnimating =
    outgoingPage !== null && outgoingPage.page !== page && !error

  const isBusy = isLoading || isAnimating

  const errorText = error
    ? t(ERROR_KEYS[error.code] ?? 'cameras.errors.load')
    : ''

  const canGoBack = !isBusy && page > 0
  const canGoNext = !isBusy && !error && items.length > 0

  function handleApplyFilters(filters) {
    if (isBusy) {
      return
    }

    // Поиск не должен запускать анимацию перелистывания.
    setOutgoingPage(null)
    setDirection(null)

    applyFilters(filters)
  }

  function handlePrevious() {
    if (!canGoBack) {
      return
    }

    setOutgoingPage({
      page,
      items: [...items],
    })

    setDirection({ page: page - 1, value: 'previous' })
    previousPage()
  }

  function handleNext() {
    if (!canGoNext) {
      return
    }

    setOutgoingPage(null)
    setDirection({ page: page + 1, value: 'next' })
    nextPage()
  }

  function handleRefresh() {
    if (isBusy) {
      return
    }

    setOutgoingPage(null)
    setDirection(null)
    refresh()
  }

  function handleCreate() {
    if (!isBusy) {
      setEditor({ cameraId: null })
    }
  }

  function handleEdit(cameraId) {
    if (!isBusy) {
      setEditor({ cameraId })
    }
  }

  function handleSaved() {
    setEditor(null)
    setDirection(null)
    setOutgoingPage(null)

    // Сохраняем фильтры, но начинаем с первой страницы.
    applyFilters({ search, enabled })
  }

  return (
    <div className="camera-list" aria-busy={isLoading}>
      <CameraListFilters
        search={search}
        enabled={enabled}
        disabled={isBusy}
        onApply={handleApplyFilters}
      />
      <div className="camera-list__toolbar">
        <button
          className="camera-list__button"
          type="button"
          onClick={handleCreate}
          disabled={isBusy}
        >
          {t('cameras.form.add')}
        </button>
        <button
          className="camera-list__button"
          type="button"
          onClick={handleRefresh}
          disabled={isBusy}
        >
          {t('cameras.refresh')}
        </button>
      </div>

      {error && (
        <p className="camera-list__message" role="alert">
          {errorText}
        </p>
      )}

      <div className="camera-list__viewport">
        {!hasLoaded ? (
          !error && (
            <p className="camera-list__message" role="status">
              {t('cameras.loading')}
            </p>
          )
        ) : (
          <div
            key={page}
            className="camera-list__page"
            data-direction={
              direction?.page === page ? direction.value : undefined
            }
          >
            {items.length === 0 ? (
              <p className="camera-list__message">
                {t(
                  search || enabled !== null
                    ? 'cameras.filters.empty'
                    : 'cameras.empty',
                )}
              </p>
            ) : (
              <ul className="camera-list__grid">
                {items.map((camera) => (
                  <li key={camera.id} className="camera-list__item">
                    <CameraCard
                      camera={camera}
                      onEdit={handleEdit}
                      disabled={isBusy}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {isAnimating && (
          <div
            className="camera-list__outgoing"
            aria-hidden="true"
            inert
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) {
                setOutgoingPage(null)
              }
            }}
          >
            {outgoingPage.items.length === 0 ? (
              <p className="camera-list__message">{t('cameras.empty')}</p>
            ) : (
              <ul className="camera-list__grid">
                {outgoingPage.items.map((camera) => (
                  <li key={camera.id} className="camera-list__item">
                    <CameraCard camera={camera} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="camera-list__pagination">
        <button
          className="camera-list__page-button"
          type="button"
          onClick={handlePrevious}
          disabled={!canGoBack}
          aria-label={t('cameras.previous')}
          title={t('cameras.previous')}
        >
          <img className="camera-list__page-arrow" src={backIcon} alt="" />
        </button>

        <span
          className="camera-list__page-label"
          aria-live="polite"
          aria-atomic="true"
        >
          {t('cameras.page', { page: page + 1 })}
        </span>

        <button
          className="camera-list__page-button"
          type="button"
          onClick={handleNext}
          disabled={!canGoNext}
          aria-label={t('cameras.next')}
          title={t('cameras.next')}
        >
          <img
            className="camera-list__page-arrow camera-list__page-arrow--next"
            src={backIcon}
            alt=""
          />
        </button>
      </div>
      {editor !== null && (
        <CameraProfileModal
          key={editor.cameraId ?? 'new'}
          camerasManager={camerasManager}
          cameraId={editor.cameraId}
          equipmentId={equipmentId}
          unitId={unitId}
          onClose={() => setEditor(null)}
          onSaved={handleSaved}
          equipmentUid={equipmentUid}
        />
      )}
    </div>
  )
}
