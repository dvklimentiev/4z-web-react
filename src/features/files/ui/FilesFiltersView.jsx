import { useTranslation } from '../../../shared/lib/localization'

const categories = [
  { value: '', key: 'all' },
  { value: 'image', key: 'image' },
  { value: 'doc', key: 'doc' },
  { value: 'archive', key: 'archive' },
]

export default function FilesFiltersView({ viewModel }) {
  const { t } = useTranslation()

  const {
    searchInput,
    categoryInput,
    canFilterCategory,
    isLoading,
    changeSearch,
    changeCategory,
    applyFilters,
    resetFilters,
  } = viewModel

  return (
    <form
      className="files-filters"
      aria-label={t('files.filters.label')}
      onSubmit={(event) => {
        event.preventDefault()
        applyFilters()
      }}
    >
      <label className="files-filter">
        <span>{t('files.filters.search')}</span>

        <input
          type="search"
          value={searchInput}
          onChange={(event) => changeSearch(event.target.value)}
          placeholder={t('files.filters.searchPlaceholder')}
        />
      </label>

      {canFilterCategory && (
        <label className="files-filter">
          <span>{t('files.filters.category')}</span>

          <select
            value={categoryInput}
            onChange={(event) => changeCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item.value} value={item.value}>
                {t(`files.filters.${item.key}`)}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="files-filter">
        <span>{t('files.filters.extension')}</span>
        <select
          value={viewModel.extension}
          onChange={(event) => viewModel.changeExtension(event.target.value)}
        >
          <option value="">{t('files.filters.allExtensions')}</option>
          {viewModel.extensions.map((ext) => (
            <option key={ext} value={ext}>
              .{ext}
            </option>
          ))}
        </select>
      </label>

      <label className="files-filter">
        <span>{t('files.filters.sort')}</span>
        <select
          value={viewModel.sort}
          onChange={(event) => viewModel.changeSort(event.target.value)}
        >
          {['newest', 'oldest', 'nameAsc', 'nameDesc'].map((value) => (
            <option key={value} value={value}>
              {t(`files.filters.${value}`)}
            </option>
          ))}
        </select>
      </label>

      <div className="files-filters__actions">
        <button type="submit" className="files-button" disabled={isLoading}>
          {t('files.filters.apply')}
        </button>

        <button
          type="button"
          className="files-button"
          onClick={resetFilters}
          disabled={isLoading}
        >
          {t('files.filters.reset')}
        </button>
      </div>
    </form>
  )
}
