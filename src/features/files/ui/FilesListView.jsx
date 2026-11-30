import { useLayoutEffect, useRef } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import FilesGridView from './FilesGridView'
import {
  httpUrl,
  formatFileSize,
  formatFileDate,
  shouldSelectFile,
} from './filePresentation'
import FilesFiltersView from './FilesFiltersView'

export default function FilesListView({
  viewModel,
  showPreview = false,
  onSelect,
  selectedCode = null,
}) {
  const { t, intlLocale } = useTranslation()

  const {
    items,
    isLoading,
    error,
    reload,
    viewMode,
    changeViewMode,
    hasFilters,
  } = viewModel

  const layoutRef = useRef(null)
  const exitAnimationRef = useRef(null)
  const previousModeRef = useRef(viewMode)

  useLayoutEffect(() => {
    if (previousModeRef.current === viewMode) return
    previousModeRef.current = viewMode

    const layout = layoutRef.current
    if (
      !layout ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const animation = layout.animate(
      [
        { opacity: 0, transform: 'translateY(4px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 140, easing: 'ease-out' },
    )

    return () => animation.cancel()
  }, [viewMode])

  async function switchView(nextMode) {
    // При быстром повторном клике учитываем последний выбор.
    exitAnimationRef.current?.cancel()
    exitAnimationRef.current = null

    if (nextMode === viewMode) return

    const layout = layoutRef.current
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (!layout || !items.length || isLoading || error || reduceMotion) {
      changeViewMode(nextMode)
      return
    }

    const animation = layout.animate(
      [{ opacity: getComputedStyle(layout).opacity }, { opacity: 0 }],
      { duration: 90, easing: 'ease-in', fill: 'forwards' },
    )

    exitAnimationRef.current = animation

    try {
      await animation.finished
    } catch {
      return
    }

    if (exitAnimationRef.current !== animation) return

    exitAnimationRef.current = null
    animation.cancel()

    if (layout.isConnected) changeViewMode(nextMode)
  }

  const errorText = error
    ? String(error.code) === '1410'
      ? t('files.errors.denied')
      : error.message || t('files.errors.load')
    : ''

  return (
    <section className="files-list" aria-busy={isLoading}>
      <FilesFiltersView viewModel={viewModel} />
      <div className="files-toolbar">
        <button
          type="button"
          className="files-button"
          onClick={reload}
          disabled={isLoading}
        >
          {t('files.actions.refresh')}
        </button>

        <div
          className="files-view-switch"
          role="group"
          aria-label={t('files.views.label')}
        >
          <button
            type="button"
            className="files-button"
            aria-pressed={viewMode === 'list'}
            onClick={() => switchView('list')}
          >
            {t('files.views.list')}
          </button>

          <button
            type="button"
            className="files-button"
            aria-pressed={viewMode === 'grid'}
            onClick={() => switchView('grid')}
          >
            {t(showPreview ? 'files.views.gallery' : 'files.views.tiles')}
          </button>
        </div>
      </div>

      <div ref={layoutRef}>
        {isLoading && <p role="status">{t('common.status.loading')}</p>}

        {error && <p role="alert">{errorText}</p>}

        {!isLoading &&
          !error &&
          (items.length === 0 ? (
            <p>
              {t(hasFilters ? 'files.filters.empty' : 'files.status.empty')}
            </p>
          ) : viewMode === 'grid' ? (
            <FilesGridView
              items={items}
              onSelect={onSelect}
              selectedCode={selectedCode}
            />
          ) : (
            <div className="files-table-wrap">
              <table className="files-table">
                <thead>
                  <tr>
                    {showPreview && (
                      <th scope="col">{t('files.columns.preview')}</th>
                    )}
                    <th scope="col">{t('files.columns.name')}</th>
                    <th scope="col">{t('files.columns.type')}</th>
                    <th scope="col">{t('files.columns.size')}</th>
                    <th scope="col">{t('files.columns.created')}</th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((file) => {
                    const previewUrl =
                      httpUrl(file.urlPreview) ?? httpUrl(file.url)

                    return (
                      <tr
                        key={file.code}
                        data-selected={file.code === selectedCode}
                        onClick={(event) => {
                          if (shouldSelectFile(event)) onSelect(file.code)
                        }}
                      >
                        {showPreview && (
                          <td>
                            {previewUrl ? (
                              <img
                                className="files-thumbnail"
                                src={previewUrl}
                                alt=""
                                loading="lazy"
                                width="48"
                                height="48"
                              />
                            ) : (
                              '—'
                            )}
                          </td>
                        )}

                        <td>
                          <button
                            type="button"
                            className="files-name-button"
                            onClick={() => onSelect(file.code)}
                          >
                            {file.name}
                          </button>
                        </td>

                        <td>{file.type}</td>
                        <td>{formatFileSize(file.size, intlLocale)}</td>
                        <td>{formatFileDate(file.created, intlLocale)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ))}
      </div>
    </section>
  )
}
