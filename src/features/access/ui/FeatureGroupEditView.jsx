import { useId } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'

export default function FeatureGroupEditView({ viewModel: vm }) {
  const { t } = useTranslation()
  const prefix = useId()

  if (!vm.group) return null

  const errorText = vm.error
    ? t(
        vm.error.code === 'FEATURE_GROUP_MEMBERS_UNCONFIRMED'
          ? 'accessFeatureGroupEdit.unconfirmed'
          : vm.error.code === 1410
            ? 'accessFeatureGroupEdit.denied'
            : 'accessFeatureGroupEdit.failed',
      )
    : ''

  return (
    <Modal
      isOpen
      size="md"
      title={t('accessFeatureGroupEdit.title')}
      overlayClassName="access-feature-modal"
      showDefaultAction={false}
      onClose={vm.isSaving || vm.isLoading ? undefined : vm.close}
    >
      <form
        className="access-feature-form"
        onSubmit={(event) => {
          event.preventDefault()
          vm.submit()
        }}
      >
        <div>
          <strong>{vm.group.fullName || vm.group.name}</strong>
          <code className="access-code">{vm.group.name}</code>
        </div>

        <p className="access-message">{t('accessFeatureGroupEdit.hint')}</p>

        {!vm.canAdd && <p>{t('accessFeatureGroupEdit.addDenied')}</p>}
        {!vm.canRemove && <p>{t('accessFeatureGroupEdit.removeDenied')}</p>}

        {(vm.permissionError || vm.featuresError) && (
          <p role="alert" className="access-message access-message--error">
            {t('accessFeatureGroupEdit.optionsError')}
          </p>
        )}

        {(vm.isLoading || vm.featuresLoading) && (
          <p role="status">{t('common.status.loading')}</p>
        )}

        <fieldset className="access-feature-groups" disabled={vm.locked}>
          <legend>{t('accessFeatureGroupForm.actions')}</legend>

          <label className="access-field" htmlFor={prefix}>
            <span>{t('accessFeatures.search')}</span>

            <input
              id={prefix}
              type="search"
              className="access-input"
              value={vm.search}
              onChange={(event) => vm.changeSearch(event.target.value)}
            />
          </label>

          <p>
            {t('accessFeatureGroupForm.selected', {
              count: vm.selectedIds.length,
            })}
          </p>

          <div className="access-feature-groups__list">
            {vm.items.map((feature) => (
              <label key={feature.id} className="access-feature-groups__item">
                <input
                  type="checkbox"
                  checked={vm.selectedIds.includes(feature.id)}
                  disabled={!vm.canToggle(feature.id)}
                  onChange={() => vm.toggle(feature.id)}
                />

                <span>
                  <strong>{feature.fullName || feature.name}</strong>
                  <code className="access-code">{feature.name}</code>
                </span>
              </label>
            ))}

            {!vm.locked && vm.items.length === 0 && (
              <p>{t('accessFeatures.empty')}</p>
            )}
          </div>
        </fieldset>

        <p className="access-message">
          {t('accessFeatureGroupEdit.changes', {
            add: vm.addedCount,
            remove: vm.removedCount,
          })}
        </p>

        {vm.notice && (
          <p
            role={vm.notice === 'saved' ? 'status' : 'alert'}
            className="access-message"
          >
            {t(`accessFeatureGroupEdit.${vm.notice}`)}
          </p>
        )}

        {vm.error && (
          <p role="alert" className="access-message access-message--error">
            {errorText}
          </p>
        )}

        <div className="access-form-actions">
          <button
            type="button"
            className="access-button"
            disabled={vm.isSaving || vm.isLoading}
            onClick={vm.close}
          >
            {t('common.actions.close')}
          </button>

          <button
            type="button"
            className="access-button"
            disabled={vm.isSaving || vm.isLoading}
            onClick={vm.reload}
          >
            {t('accessFeatureGroupEdit.reload')}
          </button>

          {vm.canEdit && (
            <button
              type="submit"
              className="access-button access-button--primary"
              disabled={!vm.canSave}
            >
              {t(vm.isSaving ? 'common.status.saving' : 'common.actions.save')}
            </button>
          )}
        </div>
      </form>
    </Modal>
  )
}
