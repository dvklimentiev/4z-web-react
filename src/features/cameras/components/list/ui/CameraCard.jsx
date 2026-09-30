import { useTranslation } from '../../../../../shared/lib/localization'
import './cameraCard.css'

export default function CameraCard({ camera, onEdit, disabled = false }) {
  const { t } = useTranslation()

  const status =
    camera.enabled === true
      ? 'enabled'
      : camera.enabled === false
        ? 'disabled'
        : 'unknown'

  return (
    <article className="camera-card">
      {onEdit && (
        <button
          className="camera-card__open"
          type="button"
          disabled={disabled}
          onClick={() => onEdit(camera.id)}
          aria-label={t('cameras.form.editCamera', {
            name: camera.name || `#${camera.id}`,
          })}
        />
      )}
      <header className="camera-card__header">
        <h3 className="camera-card__title">{camera.name || `#${camera.id}`}</h3>

        <span
          className={`camera-card__status camera-card__status--${status}`}
          title={t('cameras.columns.status')}
        >
          <span className="camera-card__dot" aria-hidden="true" />
          {t(`cameras.${status}`)}
        </span>
      </header>

      <dl className="camera-card__details">
        <div>
          <dt>{t('cameras.columns.ip')}</dt>
          <dd>{camera.ip || '—'}</dd>
        </div>

        <div>
          <dt>{t('cameras.columns.port')}</dt>
          <dd>{camera.port ?? '—'}</dd>
        </div>
      </dl>

      <p className="camera-card__description">{camera.description || '—'}</p>
    </article>
  )
}
