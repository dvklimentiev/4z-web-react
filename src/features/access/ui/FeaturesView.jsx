import { useTranslation } from '../../../shared/lib/localization'
import FeaturesTableView from './FeaturesTableView'
import FeatureCreateView from './FeatureCreateView'
import FeatureEditView from './FeatureEditView'
import FeatureGroupCreateView from './FeatureGroupCreateView'
import FeatureGroupEditView from './FeatureGroupEditView'

export default function FeaturesView({ viewModel: vm }) {
  const { t } = useTranslation()

  const errorText = vm.listError
    ? vm.listError === vm.groupsError
      ? t('accessFeatures.groupsLoadError')
      : vm.listError.code === 'FEATURE_GROUP_UNAVAILABLE'
        ? t('accessFeatures.groupUnavailable')
        : vm.listError.code === 1410
          ? t('accessFeatures.errors.denied')
          : vm.listError.message || t('accessFeatures.errors.load')
    : ''

  function handleSearch(event) {
    event.preventDefault()
    vm.applySearch()
  }

  return (
    <section className="access-section">
      <FeatureCreateView viewModel={vm} />
      <FeatureEditView viewModel={vm.edit} />
      <FeatureGroupCreateView viewModel={vm.groupCreate} />
      <FeatureGroupEditView viewModel={vm.groupEdit} />

      <form onSubmit={handleSearch} className="access-toolbar">
        <label className="access-field">
          <span>{t('accessFeatures.search')}</span>

          <input
            type="search"
            value={vm.searchInput}
            onChange={(event) => vm.changeSearch(event.target.value)}
            className="access-input"
          />
        </label>

        <label className="access-field">
          <span>{t('accessFeatures.group')}</span>

          <select
            className="access-input"
            value={vm.groupId ?? ''}
            disabled={vm.groupsLoading || Boolean(vm.groupsError)}
            onChange={(event) => vm.changeGroup(event.target.value)}
          >
            <option value="">
              {t(
                vm.groupsLoading
                  ? 'common.status.loading'
                  : 'accessFeatures.allGroups',
              )}
            </option>

            {vm.groupId !== null && !vm.selectedGroup && (
              <option value={vm.groupId} disabled>
                {t('accessFeatures.groupUnavailable')}
              </option>
            )}

            {vm.groups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.fullName || group.name}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          disabled={vm.listLoading}
          className="access-button access-button--primary"
        >
          {t('accessFeatures.find')}
        </button>

        <button
          type="button"
          onClick={vm.resetFilters}
          className="access-button"
        >
          {t('accessFeatures.reset')}
        </button>

        <button
          type="button"
          onClick={vm.reload}
          disabled={vm.listLoading || vm.groupsLoading}
          className="access-button"
        >
          {t('accessFeatures.refresh')}
        </button>
      </form>

      {vm.groupsError && vm.listError !== vm.groupsError && (
        <p role="alert" className="access-message access-message--error">
          {t('accessFeatures.groupsLoadError')}
        </p>
      )}

      {vm.listLoading && (
        <p role="status" className="access-message">
          {t('common.status.loading')}
        </p>
      )}

      {vm.listError && (
        <p role="alert" className="access-message access-message--error">
          {errorText}
        </p>
      )}

      {!vm.listLoading && !vm.listError && (
        <>
          <p className="access-count">
            {t('accessFeatures.count', {
              count: vm.features.length,
            })}
          </p>

          {vm.features.length === 0 && (
            <p className="access-empty">{t('accessFeatures.empty')}</p>
          )}
        </>
      )}

      <FeaturesTableView viewModel={vm} />
    </section>
  )
}
