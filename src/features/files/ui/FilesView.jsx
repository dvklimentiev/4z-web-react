import { useId } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import FilesListView from './FilesListView'
import FileUploadModalView from './FileUploadModalView'
import FileDetailsPanel from './FileDetailsPanel'
import ImageViewer from './ImageViewer'
import FileRemoveModalView from './FileRemoveModalView'
import './files.css'

const tabs = [
  { id: 'files', labelKey: 'files.tabs.files' },
  { id: 'gallery', labelKey: 'files.tabs.gallery' },
]

export default function FilesView({ viewModel }) {
  const { t } = useTranslation()
  const idPrefix = useId()
  const {
    activeTab,
    changeTab,
    access,
    files,
    gallery,
    canUpload,
    upload,
    openUpload,
    selectedFile,
    selectFile,
    closeFile,
    viewer,
    openViewer,
    closeViewer,
    canRemove,
    remove,
    openRemove,
  } = viewModel

  function handleTabKeyDown(event, index) {
    let nextIndex

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % tabs.length
        break
      case 'ArrowLeft':
        nextIndex = (index + tabs.length - 1) % tabs.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = tabs.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    changeTab(tabs[nextIndex].id)

    const buttons =
      event.currentTarget.parentElement.querySelectorAll('[role="tab"]')

    buttons[nextIndex]?.focus()
  }

  return (
    <section
      className={selectedFile ? 'files-page files-page--details' : 'files-page'}
    >
      <div className="files-page__header">
        <h1>{t('files.title')}</h1>

        {canUpload && (
          <button type="button" className="files-button" onClick={openUpload}>
            {t('files.upload.submit')}
          </button>
        )}
      </div>

      <div
        role="tablist"
        aria-label={t('files.tabs.label')}
        className="files-tabs"
        data-active-tab={activeTab}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            id={`${idPrefix}-${tab.id}-tab`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`${idPrefix}-${tab.id}-panel`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => changeTab(tab.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            className="files-tab"
          >
            {t(tab.labelKey)}
          </button>
        ))}
      </div>

      {access.isLoading && (
        <p role="status">{t('files.status.checkingAccess')}</p>
      )}

      {!access.isLoading && !access.isAllowed && (
        <div>
          <p role="alert">
            {access.error
              ? access.error.message || t('files.errors.access')
              : t('files.errors.denied')}
          </p>

          <button
            type="button"
            className="files-button"
            onClick={access.reload}
          >
            {t('common.actions.retry')}
          </button>
        </div>
      )}

      <div
        id={`${idPrefix}-files-panel`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-files-tab`}
        hidden={activeTab !== 'files'}
        tabIndex={0}
      >
        <h2 className="files-section-title">{t('files.sections.all')}</h2>
        {access.isAllowed && (
          <FilesListView
            viewModel={files}
            onSelect={selectFile}
            selectedCode={selectedFile?.code}
          />
        )}
      </div>

      <div
        id={`${idPrefix}-gallery-panel`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-gallery-tab`}
        hidden={activeTab !== 'gallery'}
        tabIndex={0}
      >
        <h2 className="files-section-title">{t('files.sections.images')}</h2>
        {access.isAllowed && (
          <FilesListView
            viewModel={gallery}
            showPreview
            onSelect={selectFile}
            selectedCode={selectedFile?.code}
          />
        )}
      </div>

      {selectedFile && (
        <FileDetailsPanel
          key={selectedFile.code}
          file={selectedFile}
          onClose={closeFile}
          onPreview={openViewer}
          canRemove={canRemove}
          onRemove={openRemove}
        />
      )}

      <FileUploadModalView viewModel={upload} />
      {remove.file && <FileRemoveModalView viewModel={remove} />}
      {viewer && (
        <ImageViewer
          images={viewer.images}
          initialCode={viewer.initialCode}
          onClose={closeViewer}
        />
      )}
    </section>
  )
}
