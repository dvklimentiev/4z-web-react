import { useState } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import useMaintenanceCatalog from './useMaintenanceCatalog'
import MaintenanceEditor from './MaintenanceEditor'
import MaintenanceDetails from './MaintenanceDetails'

export default function MaintenanceTypes({ unitId, isAdmin = false, onBack }) {
  const { t } = useTranslation()
  const [selectedId, setSelectedId] = useState(null)
  const [creating, setCreating] = useState(false)
  const catalog = useMaintenanceCatalog(unitId, isAdmin === true)

  if (isAdmin !== true) {
    return (
      <p className="maintenance-list__notice">
        {t('maintenance.manage.denied')}
      </p>
    )
  }

  if (creating) {
    return (
      <MaintenanceEditor
        kind="type"
        unitId={unitId}
        isAdmin={isAdmin}
        onCancel={() => setCreating(false)}
        onSuccess={(id) => {
          catalog.reload()
          setCreating(false)
          setSelectedId(id)
        }}
      />
    )
  }

  if (selectedId !== null) {
    return (
      <MaintenanceDetails
        key={selectedId}
        typeId={selectedId}
        unitId={unitId}
        isAdmin={isAdmin}
        onChanged={catalog.reload}
        onBack={() => setSelectedId(null)}
      />
    )
  }

  return (
    <section className="maintenance-list maintenance-details-view">
      <div className="maintenance-toolbar">
        <button type="button" className="maintenance-control" onClick={onBack}>
          {t('maintenance.details.back')}
        </button>

        <div className="maintenance-create__actions">
          <button
            type="button"
            className="maintenance-control"
            disabled={catalog.isLoading}
            onClick={catalog.reload}
          >
            {t('maintenance.refresh')}
          </button>

          <button
            type="button"
            className="maintenance-control maintenance-control--primary"
            disabled={!Number.isInteger(Number(unitId)) || Number(unitId) <= 0}
            onClick={() => setCreating(true)}
          >
            {t('maintenance.create.newType')}
          </button>
        </div>
      </div>

      <h3>{t('maintenance.manage.types')}</h3>

      {catalog.isLoading ? (
        <p className="maintenance-list__notice" role="status">
          {t('maintenance.create.typesLoading')}
        </p>
      ) : catalog.error ? (
        <p
          className="maintenance-list__notice maintenance-list__notice--error"
          role="alert"
        >
          {t('maintenance.create.typesFailed')}
        </p>
      ) : !catalog.items.length ? (
        <p className="maintenance-list__empty">
          {t('maintenance.manage.emptyTypes')}
        </p>
      ) : (
        <div className="maintenance-list__items">
          {catalog.items.map((item) => (
            <article className="maintenance-list__card" key={item.id}>
              <h3 className="maintenance-list__name">
                <button
                  type="button"
                  className="maintenance-work-link"
                  onClick={() => setSelectedId(item.id)}
                >
                  {item.name || '—'}
                </button>
              </h3>

              <p className="maintenance-list__description">
                {item.description || '—'}
              </p>

              <span className="maintenance-list__number">
                {t(
                  item.unit == null
                    ? 'maintenance.manage.shared'
                    : 'maintenance.manage.organization',
                )}
              </span>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
