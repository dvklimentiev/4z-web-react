import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from '../../../shared/lib/localization'

const INITIAL_FILTERS = { q: '', category: '' }
const CATEGORIES = ['', 'image', 'doc', 'archive']
const EMPTY_FILES = []

function getExtension(file) {
  const ext = file.ext?.trim().replace(/^\.+/, '')
  if (ext) return ext.toLowerCase()

  const dot = file.name.lastIndexOf('.')
  return dot > 0
    ? file.name
        .slice(dot + 1)
        .trim()
        .toLowerCase()
    : ''
}

function compareDates(a, b, newestFirst) {
  const aTime = Date.parse(a.created)
  const bTime = Date.parse(b.created)

  // Файлы без даты идут в конце при обоих направлениях сортировки.
  if (Number.isNaN(aTime)) return Number.isNaN(bTime) ? 0 : 1
  if (Number.isNaN(bTime)) return -1

  return newestFirst ? bTime - aTime : aTime - bTime
}

export default function useFilesListViewModel({
  filesApi,
  category = null,
  enabled = false,
  initialViewMode = 'list',
}) {
  const { intlLocale } = useTranslation()
  const [viewMode, setViewMode] = useState(initialViewMode)
  const [draft, setDraft] = useState(INITIAL_FILTERS)
  const [query, setQuery] = useState(INITIAL_FILTERS)
  const [revision, setRevision] = useState(0)
  const [sort, setSort] = useState('newest')
  const [extension, setExtension] = useState('')
  const [result, setResult] = useState(null)

  const canFilterCategory = category === null
  const effectiveCategory = category ?? (query.category || null)
  const q = query.q
  const loadKey = JSON.stringify([effectiveCategory, q, revision])
  const requestKey = JSON.stringify([loadKey, extension])

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()
    const { signal } = controller

    async function load() {
      try {
        const items = await filesApi.findAll(
          { category: effectiveCategory, q },
          { signal },
        )

        if (!signal.aborted) {
          setResult({ api: filesApi, key: loadKey, items, error: null })
        }
      } catch (error) {
        if (!signal.aborted) {
          setResult({ api: filesApi, key: loadKey, items: [], error })
        }
      }
    }

    load()
    return () => controller.abort()
  }, [enabled, filesApi, effectiveCategory, q, loadKey])

  const isCurrent =
    enabled && result?.api === filesApi && result.key === loadKey
  const isLoading = enabled && !isCurrent
  const source = isCurrent ? result.items : EMPTY_FILES

  const collator = useMemo(
    () => new Intl.Collator(intlLocale, { numeric: true, sensitivity: 'base' }),
    [intlLocale],
  )

  const extensions = useMemo(() => {
    const values = new Set(source.map(getExtension).filter(Boolean))
    // Фильтр остаётся видимым, даже если последний такой файл удалили.
    if (extension) values.add(extension)
    return [...values].sort(collator.compare)
  }, [source, extension, collator])

  const items = useMemo(() => {
    const visible = extension
      ? source.filter((file) => getExtension(file) === extension)
      : [...source]

    return visible.sort((a, b) => {
      const byName = collator.compare(a.name, b.name)

      if (sort === 'nameAsc') return byName
      if (sort === 'nameDesc') return -byName

      return compareDates(a, b, sort === 'newest') || byName
    })
  }, [source, extension, sort, collator])

  function reload() {
    setRevision((value) => value + 1)
  }

  function applyFilters() {
    if (isLoading) return

    setQuery({
      q: draft.q.trim(),
      category: canFilterCategory ? draft.category : '',
    })
    reload()
  }

  function resetFilters() {
    setDraft(INITIAL_FILTERS)
    setQuery(INITIAL_FILTERS)
    setExtension('')
    setSort('newest')
    reload()
  }

  return {
    items,
    requestKey,
    isLoading,
    error: isCurrent ? result.error : null,
    hasFilters: Boolean(
      q || (canFilterCategory && query.category) || extension,
    ),
    searchInput: draft.q,
    categoryInput: draft.category,
    canFilterCategory,
    sort,
    extension,
    extensions,
    changeSort: setSort,
    changeExtension: setExtension,
    changeSearch(value) {
      setDraft((current) => ({ ...current, q: value }))
    },
    changeCategory(value) {
      if (canFilterCategory && CATEGORIES.includes(value)) {
        setDraft((current) => ({ ...current, category: value }))
      }
    },
    viewMode,
    changeViewMode(value) {
      if (value === 'list' || value === 'grid') setViewMode(value)
    },
    applyFilters,
    resetFilters,
    reload,
    refreshFromStart: reload,
  }
}
