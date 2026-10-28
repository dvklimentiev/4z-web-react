import { useTranslation } from '../../../shared/lib/localization'
import useGroupedFeatureOptionsViewModel from '../viewmodel/useGroupedFeatureOptionsViewModel'

export default function GroupedFeatureSelect({
  featuresApi,
  features,
  label,
  placeholder,
  value,
  valueField = 'id',
  disabled = false,
  required = false,
  onChange,
}) {
  const { t } = useTranslation()
  const vm = useGroupedFeatureOptionsViewModel({ featuresApi, features })

  const missing =
    value !== '' &&
    !features.some((feature) => String(feature[valueField]) === String(value))

  function renderOption(feature) {
    return (
      <option key={feature.id} value={feature[valueField]}>
        {feature.fullName
          ? `${feature.fullName} · ${feature.name}`
          : feature.name}
      </option>
    )
  }

  return (
    <div>
      <label className="access-field">
        <span>{label}</span>

        <select
          className="access-input"
          value={value}
          disabled={disabled}
          required={required}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value="">{placeholder}</option>

          {missing && (
            <option value={value} disabled>
              {t('accessRules.entityFallback', { id: value })}
            </option>
          )}

          {vm.isLoading || vm.error
            ? features.map(renderOption)
            : vm.sections.map((section) => (
                <optgroup
                  key={section.id}
                  label={
                    section.label ?? t('accessFeatures.grouping.ungrouped')
                  }
                >
                  {section.rows.map(renderOption)}
                </optgroup>
              ))}
        </select>
      </label>

      {vm.isLoading && (
        <p role="status" className="access-message">
          {t('accessFeatureSelect.loading')}
        </p>
      )}

      {vm.error && (
        <p role="alert" className="access-message access-message--error">
          {t('accessFeatureSelect.fallback')}
        </p>
      )}
    </div>
  )
}
