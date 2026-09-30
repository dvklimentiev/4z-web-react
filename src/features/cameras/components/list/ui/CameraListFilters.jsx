import { useId, useState } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function CameraListFilters({
  search,
  enabled,
  disabled,
  onApply,
}) {
  const { t } = useTranslation()
  const id = useId()

  const [searchDraft, setSearchDraft] = useState(search)
  const [enabledDraft, setEnabledDraft] = useState(
    enabled === null ? '' : String(enabled),
  )

  function handleSubmit(event) {
    event.preventDefault()

    if (disabled) {
      return
    }

    onApply({
      search: searchDraft.trim(),
      enabled: enabledDraft === '' ? null : Number(enabledDraft),
    })
  }

  function handleReset() {
    if (disabled) {
      return
    }

    setSearchDraft('')
    setEnabledDraft('')

    onApply({
      search: '',
      enabled: null,
    })
  }

  return (
    <form className="camera-list__filters" onSubmit={handleSubmit}>
      <div className="camera-list__filter camera-list__filter--search">
        <label htmlFor={`${id}-search`}>{t('cameras.filters.search')}</label>

        <input
          id={`${id}-search`}
          type="search"
          value={searchDraft}
          placeholder={t('cameras.filters.searchPlaceholder')}
          onChange={(event) => setSearchDraft(event.target.value)}
          disabled={disabled}
        />
      </div>

      <div className="camera-list__filter">
        <label htmlFor={`${id}-enabled`}>{t('cameras.filters.status')}</label>

        <select
          id={`${id}-enabled`}
          value={enabledDraft}
          onChange={(event) => setEnabledDraft(event.target.value)}
          disabled={disabled}
        >
          <option value="">{t('cameras.filters.all')}</option>
          <option value="1">{t('cameras.filters.enabled')}</option>
          <option value="0">{t('cameras.filters.disabled')}</option>
        </select>
      </div>

      <button className="camera-list__button" type="submit" disabled={disabled}>
        {t('cameras.filters.apply')}
      </button>

      <button
        className="camera-list__button"
        type="button"
        onClick={handleReset}
        disabled={disabled}
      >
        {t('cameras.filters.reset')}
      </button>
    </form>
  )
}
