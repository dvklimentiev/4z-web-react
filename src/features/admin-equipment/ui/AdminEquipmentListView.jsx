import { useTranslation } from '../../../shared/lib/localization'
import {
  getEquipmentId,
  isActivated,
  isBlocked,
} from '../model/equipmentHelpers'
import {
  formatDate,
  getAdminEquipmentErrorText,
  ownedOptions,
} from './equipmentPresentation'

export default function AdminEquipmentListView({
  viewModel,
  onOpenEquipment,
  onCreate,
}) {
  const { t, intlLocale } = useTranslation()

  const {
    unitId,
    filteredItems,
    modelOptions,
    search,
    owned,
    model,
    isLoading,
    loadError,
    actionError,
    busyId,
    changeSearch,
    changeOwned,
    changeModel,
    reload,
    blockEquipment,
    unblockEquipment,
    removeEquipment,
  } = viewModel

  const loadErrorText = getAdminEquipmentErrorText(
    loadError,
    'adminEquipmentLoad',
    t,
  )

  const actionErrorText = getAdminEquipmentErrorText(
    actionError,
    'adminEquipmentAction',
    t,
  )

  const isActionBusy = busyId != null

  function handleRemove(item) {
    if (isActionBusy) return

    const confirmed = window.confirm(
      t('adminEquipment.actions.confirmRemove', {
        name: item.name || item.uid || getEquipmentId(item),
      }),
    )

    if (confirmed) {
      removeEquipment(item)
    }
  }

  return (
    <section className="admin-equipment-page admin-equipment-page--list">
      <header className="admin-equipment-page__header">
        <div>
          <h1>{t('adminEquipment.title')}</h1>
          <p>
            {t('adminEquipment.total', {
              count: filteredItems.length,
            })}
          </p>
        </div>

        <button
          type="button"
          className="admin-equipment-page__create"
          disabled={!unitId}
          onClick={onCreate}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>

          {t('adminEquipment.actions.add')}
        </button>
      </header>

      <div className="admin-equipment-filters">
        <label className="admin-equipment-filters__field admin-equipment-filters__field--search">
          <span>{t('adminEquipment.searchPlaceholder')}</span>

          <input
            type="search"
            value={search}
            onChange={(event) => changeSearch(event.target.value)}
            placeholder={t('adminEquipment.searchPlaceholder')}
          />
        </label>

        <label className="admin-equipment-filters__field">
          <span>{t('adminEquipment.columns.status')}</span>

          <select
            value={owned}
            onChange={(event) => changeOwned(event.target.value)}
          >
            {ownedOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {t(option.labelKey)}
              </option>
            ))}
          </select>
        </label>

        <label className="admin-equipment-filters__field">
          <span>{t('adminEquipment.fields.model')}</span>

          <select
            value={model}
            onChange={(event) => changeModel(event.target.value)}
          >
            <option value="all">{t('adminEquipment.filters.allModels')}</option>

            {modelOptions.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name ||
                  t('adminEquipment.fallbacks.model', {
                    id: item.id,
                  })}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className="admin-equipment-filters__refresh"
          onClick={reload}
          disabled={isLoading}
        >
          {t('adminEquipment.actions.refresh')}
        </button>
      </div>

      {loadErrorText && (
        <div className="admin-equipment-page__error" role="alert">
          {loadErrorText}
        </div>
      )}

      {actionErrorText && (
        <div className="admin-equipment-page__error" role="alert">
          {actionErrorText}
        </div>
      )}

      <div className="admin-equipment-table" aria-busy={isLoading}>
        <div className="admin-equipment-table__head">
          <span>{t('adminEquipment.columns.status')}</span>
          <span>ID</span>
          <span>{t('adminEquipment.columns.serialNumber')}</span>
          <span>{t('adminEquipment.columns.date')}</span>
          <span>{t('adminEquipment.columns.model')}</span>
          <span>{t('adminEquipment.columns.type')}</span>
          <span>{t('adminEquipment.columns.name')}</span>
          <span>{t('adminEquipment.columns.errors')}</span>
          <span>{t('adminEquipment.columns.actions')}</span>
        </div>

        {filteredItems.map((item) => {
          const id = getEquipmentId(item)
          const blocked = isBlocked(item)
          const activated = isActivated(item)

          return (
            <div
              className="admin-equipment-table__row"
              key={id}
              role="link"
              tabIndex={0}
              onClick={(event) => {
                if (event.target.closest('button')) return

                onOpenEquipment(item)
              }}
              onKeyDown={(event) => {
                if (
                  event.target === event.currentTarget &&
                  event.key === 'Enter'
                ) {
                  onOpenEquipment(item)
                }
              }}
            >
              <span>
                {blocked ? (
                  <span className="admin-equipment-status admin-equipment-status--blocked">
                    {t('adminEquipment.status.blocked')}
                  </span>
                ) : activated ? (
                  <span className="admin-equipment-status admin-equipment-status--active">
                    {t('adminEquipment.status.activated')}
                  </span>
                ) : (
                  <span className="admin-equipment-status">
                    {t('adminEquipment.status.notActivated')}
                  </span>
                )}
              </span>

              <span>{id}</span>
              <span>{item.uid || '-'}</span>
              <span>{formatDate(item.date_made, intlLocale)}</span>
              <span>{item.model_name || '-'}</span>
              <span>{item.kind || '-'}</span>
              <span>{item.name || '-'}</span>
              <span>{item.errors ?? 0}</span>

              <span className="admin-equipment-table__actions">
                {blocked ? (
                  <button
                    type="button"
                    disabled={isActionBusy}
                    onClick={() => unblockEquipment(item)}
                  >
                    {t('adminEquipment.actions.unblock')}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isActionBusy}
                    onClick={() => blockEquipment(item)}
                  >
                    {t('adminEquipment.actions.block')}
                  </button>
                )}

                <button
                  type="button"
                  disabled={isActionBusy || Number(item.permission) > 0}
                  onClick={() => handleRemove(item)}
                >
                  {t('adminEquipment.actions.remove')}
                </button>
              </span>
            </div>
          )
        })}

        {isLoading && (
          <div className="admin-equipment-table__empty" role="status">
            {t('adminEquipment.states.listLoading')}
          </div>
        )}

        {!isLoading && !loadErrorText && !filteredItems.length && (
          <div className="admin-equipment-table__empty">
            {t('adminEquipment.states.listEmpty')}
          </div>
        )}
      </div>
    </section>
  )
}
