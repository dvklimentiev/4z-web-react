import { useTranslation } from '../../../../../shared/lib/localization'
import useMalfunctionTypeList from './useMalfunctionTypeList'
import './malfunctionTypeList.css'

export default function MalfunctionTypeList({
  isActive,
  unitId,
  refreshKey = 0,
  onAdd,
  onEdit,
  onBack,
}) {
  const { t } = useTranslation()

  const { items, isLoading, deletingId, error, deleteError, remove } =
    useMalfunctionTypeList({
      isActive,
      unitId,
      refreshKey,
    })

  function formatLevel(level) {
    const normalizedLevel = Number(level)

    return Number.isInteger(normalizedLevel) ? normalizedLevel + 1 : '—'
  }

  async function handleRemove(id) {
    const isConfirmed = window.confirm(t('malfunctionTypes.list.confirmRemove'))

    if (!isConfirmed) {
      return
    }

    await remove(id)
  }

  if (!isActive) {
    return null
  }

  return (
    <section className="malfunction-type-list">
      <header className="malfunction-type-list__header">
        <button
          type="button"
          className="malfunction-type-list__back"
          onClick={onBack}
        >
          <span aria-hidden="true">←</span>
          {t('malfunctionTypes.list.back')}
        </button>

        <button
          type="button"
          className="malfunction-type-list__add"
          onClick={onAdd}
        >
          {t('malfunctionTypes.actions.add')}
        </button>
      </header>

      {deleteError && (
        <p
          className="malfunction-type-list__message malfunction-type-list__message--error"
          role="alert"
        >
          {deleteError.message || t('malfunctionTypes.errors.remove')}
        </p>
      )}

      {isLoading && (
        <p className="malfunction-type-list__message" role="status">
          {t('malfunctionTypes.list.loading')}
        </p>
      )}

      {!isLoading && error && (
        <p
          className="malfunction-type-list__message malfunction-type-list__message--error"
          role="alert"
        >
          {error.message || t('malfunctionTypes.errors.listLoad')}
        </p>
      )}

      {!isLoading && !error && items.length === 0 && (
        <p className="malfunction-type-list__message">
          {t('malfunctionTypes.list.empty')}
        </p>
      )}

      {!isLoading && !error && items.length > 0 && (
        <div className="malfunction-type-list__table-wrap">
          <table className="malfunction-type-list__table">
            <thead>
              <tr>
                <th>{t('malfunctionTypes.list.columns.name')}</th>
                <th>{t('malfunctionTypes.list.columns.description')}</th>
                <th>{t('malfunctionTypes.list.columns.level')}</th>
                <th>{t('malfunctionTypes.list.columns.actions')}</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => {
                const isDeleting = deletingId === item.id

                return (
                  <tr key={item.key}>
                    <td>{item.name || '—'}</td>
                    <td>{item.description || '—'}</td>
                    <td>{formatLevel(item.level)}</td>

                    <td>
                      <div className="malfunction-type-list__actions">
                        <button
                          type="button"
                          onClick={() => onEdit?.(item.id)}
                          disabled={deletingId !== null}
                        >
                          {t('malfunctionTypes.list.edit')}
                        </button>

                        <button
                          type="button"
                          className="malfunction-type-list__remove"
                          onClick={() => handleRemove(item.id)}
                          disabled={deletingId !== null}
                        >
                          {isDeleting
                            ? t('malfunctionTypes.list.removing')
                            : t('malfunctionTypes.list.remove')}
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
