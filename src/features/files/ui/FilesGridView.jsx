import { useState } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import {
  httpUrl,
  formatFileSize,
  formatFileDate,
  shouldSelectFile,
} from './filePresentation'

function FilePreview({ file }) {
  const [failedUrls, setFailedUrls] = useState([])

  const candidates =
    file.category === 'image'
      ? [httpUrl(file.urlPreview), httpUrl(file.url)]
      : []

  const source = candidates.find((url) => url && !failedUrls.includes(url))

  return (
    <div className="files-card__preview">
      {source ? (
        <img
          key={source}
          src={source}
          alt=""
          loading="lazy"
          onError={() => {
            setFailedUrls((current) => [...current, source])
          }}
        />
      ) : (
        <span>{file.ext.toUpperCase() || file.type}</span>
      )}
    </div>
  )
}

export default function FilesGridView({
  items,
  onSelect,
  selectedCode = null,
}) {
  const { t, intlLocale } = useTranslation()

  return (
    <div className="files-grid">
      {items.map((file) => (
        <article
          key={file.code}
          className="files-card"
          data-selected={file.code === selectedCode}
          onClick={(event) => {
            if (shouldSelectFile(event)) onSelect(file.code)
          }}
        >
          <FilePreview file={file} />

          <div className="files-card__body">
            <h3>
              <button
                type="button"
                className="files-name-button"
                onClick={() => onSelect(file.code)}
              >
                {file.name}
              </button>
            </h3>

            <p>{file.type}</p>
            <p>{formatFileSize(file.size, intlLocale)}</p>
            <p>{formatFileDate(file.created, intlLocale)}</p>

            {httpUrl(file.url) && (
              <a
                className="files-button"
                href={httpUrl(file.url)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('files.actions.open')}
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}
