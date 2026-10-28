import { useTranslation } from '../../../shared/lib/localization'
import useFeatureGroupingViewModel from '../viewmodel/useFeatureGroupingViewModel'

export default function FeaturesTableView({ viewModel }) {
  const { t } = useTranslation()
  const vm = useFeatureGroupingViewModel(viewModel)

  if (!vm.isVisible) return null

  return (
    <div className="access-section">
      <label className="access-features__grouping">
        <input
          type="checkbox"
          role="switch"
          checked={vm.isGrouped}
          disabled={!vm.isGrouped && !vm.canEnable}
          onChange={(event) => vm.changeGrouping(event.target.checked)}
        />

        <span className="access-features__switch-track" aria-hidden="true" />

        <span>{t('accessFeatures.grouping.toggle')}</span>
      </label>

      {vm.isGrouped && (
        <p className="access-message">{t('accessFeatures.grouping.hint')}</p>
      )}

      {vm.isLoading && (
        <p role="status" className="access-message">
          {t('common.status.loading')}
        </p>
      )}

      {vm.error && (
        <p role="alert" className="access-message access-message--error">
          {t('accessFeatures.grouping.loadError')}
        </p>
      )}

      {!vm.isLoading && !vm.error && vm.sections.length > 0 && (
        <div className="access-table-wrap">
          <table className="access-table">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">{t('accessFeatures.name')}</th>
                <th scope="col">{t('accessFeatures.fullName')}</th>
                <th scope="col">{t('accessFeatures.description')}</th>
                {viewModel.edit.canUpdate && (
                  <th scope="col">{t('accessFeatureEdit.actions')}</th>
                )}
              </tr>
            </thead>

            {vm.sections.map((section) => {
              const isExpanded =
                !vm.isGrouped || vm.isSectionExpanded(section.id)

              return (
                <tbody key={section.id}>
                  {vm.isGrouped && (
                    <tr>
                      <th
                        scope="rowgroup"
                        colSpan={viewModel.edit.canUpdate ? 5 : 4}
                        className="access-features__group-title"
                      >
                        <div className="access-features__group-bar">
                          <button
                            type="button"
                            className="access-features__group-toggle"
                            aria-expanded={isExpanded}
                            onClick={() => vm.toggleSection(section.id)}
                          >
                            <svg
                              className="access-features__group-arrow"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="m9 5 7 7-7 7" />
                            </svg>

                            <span className="access-features__group-heading">
                              <span>
                                {section.name ||
                                  t('accessFeatures.grouping.ungrouped')}
                              </span>

                              <span className="access-features__group-count">
                                {t('accessFeatures.grouping.count', {
                                  count: section.rows.length,
                                })}
                              </span>
                            </span>
                          </button>

                          {section.group && viewModel.groupEdit.canEdit && (
                            <button
                              type="button"
                              className="access-button access-features__group-edit"
                              onClick={() =>
                                viewModel.groupEdit.open(section.group)
                              }
                              aria-label={`${t('accessFeatureGroupEdit.button')}: ${section.name}`}
                            >
                              {t('accessFeatureGroupEdit.button')}
                            </button>
                          )}
                        </div>
                      </th>
                    </tr>
                  )}

                  {section.rows.map((feature) => (
                    <FeatureRow
                      key={feature.id}
                      feature={feature}
                      isExpanded={isExpanded}
                      edit={viewModel.edit}
                    />
                  ))}
                </tbody>
              )
            })}
          </table>
        </div>
      )}
    </div>
  )
}

function FeatureRow({ feature, isExpanded, edit }) {
  const { t } = useTranslation()

  const values = [
    feature.id,
    feature.name,
    feature.fullName || feature.name,
    feature.description || '—',
  ]

  if (edit.canUpdate) {
    values.push(
      <button
        key="edit"
        type="button"
        className="access-button access-feature-edit-button"
        disabled={!edit.canOpen}
        onClick={() => edit.open(feature)}
        aria-label={t('accessFeatureEdit.open', {
          name: feature.fullName || feature.name,
        })}
      >
        {t('accessFeatureEdit.edit')}
      </button>,
    )
  }

  return (
    <tr
      className="access-features__row"
      data-expanded={isExpanded}
      aria-hidden={!isExpanded}
      inert={!isExpanded}
    >
      {values.map((value, index) => (
        <td key={index} className="access-features__cell">
          <div className="access-features__cell-collapse">
            <div className="access-features__cell-inner">
              <div
                className={
                  index === 1
                    ? 'access-features__cell-value access-code'
                    : 'access-features__cell-value'
                }
              >
                {value}
              </div>
            </div>
          </div>
        </td>
      ))}
    </tr>
  )
}
