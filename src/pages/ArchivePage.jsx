import { useEffect, useRef, useState } from 'react'
import {
  fetchDataset,
  fetchDatasets,
  fetchDatasetValues,
  updateDatasetProxy,
  createDataset,
  updateDatasetProfile,
  removeDataset,
} from '../features/archive/api/archiveApi'
import DatasetTree from '../features/archive/ui/DatasetTree'
import { getAuthData } from '../features/auth/model/authStorage'
import Loader from '../shared/ui/loader/Loader'
import '../features/archive/ui/archive.css'
import DatasetTable from '../features/archive/ui/DatasetTable'
import DatasetChart from '../features/archive/ui/DatasetChart'
import DatasetFilters from '../features/archive/ui/DatasetFilters'
import DatasetContextMenu from '../features/archive/ui/DatasetContextMenu'
import DatasetProfileModal from '../features/archive/ui/DatasetProfileModal'
import * as XLSX from 'xlsx'
import { openDatasetParameterPicker } from '../features/archive/ui/openDatasetParameterPicker'
import DatasetInfoPanel from '../features/archive/ui/DatasetInfoPanel'
import DatasetTopBar from '../features/archive/ui/DatasetTopBar'
import Modal from '../shared/ui/modal/Modal'
import exportErrorIcon from '../assets/img/svg/folder-xmark-svgrepo-com.svg'
import { getApplicationSettings } from '../features/settings/model/settingsStorage'
import { isCtrlHotkey, isEditableTarget } from '../shared/lib/hotkeys'

function parseDatasetProxy(value) {
  if (value && typeof value === 'object') {
    return value
  }

  try {
    return JSON.parse(value || '{}')
  } catch {
    return {}
  }
}

function getValidDate(value) {
  if (!value) return null

  const date =
    value instanceof Date ? value : new Date(String(value).replace(' ', 'T'))

  return Number.isNaN(date.getTime()) ? null : date
}

function formatDatasetDate(value) {
  const date = getValidDate(value)

  if (!date) return null

  const pad = (number, length = 2) => String(number).padStart(length, '0')

  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.` +
    pad(date.getMilliseconds(), 3)
  )
}

function normalizeDatasetProxy(proxy = {}) {
  const now = new Date()
  const defaultStart = new Date(now.getTime() - 6 * 60 * 60 * 1000)

  const level = Number(proxy.level)
  const page = Number(proxy.page)
  const offset = Number(proxy.offset)

  return {
    ...proxy,
    ids: Array.isArray(proxy.ids) ? proxy.ids : [],
    names: Array.isArray(proxy.names) ? proxy.names : [],
    level: [0, 1, 2].includes(level) ? level : 1,
    dateStart:
      formatDatasetDate(proxy.dateStart) || formatDatasetDate(defaultStart),
    dateFinish: formatDatasetDate(proxy.dateFinish) || formatDatasetDate(now),
    page: Number.isFinite(page) ? page : 0,
    offset: Number.isFinite(offset) ? offset : 100,
  }
}

const DATASET_ROOT_KEY = '__root__'

function getDatasetParentKey(parent) {
  return parent == null || Number(parent) === 0
    ? DATASET_ROOT_KEY
    : String(parent)
}

function getOrderedDatasetItems(items, query) {
  const normalizedQuery = query.trim().toLowerCase()
  const childrenByParent = new Map()
  const itemById = new Map()

  items.forEach((item) => {
    itemById.set(String(item.id), item)

    const key = getDatasetParentKey(item.parent)
    const children = childrenByParent.get(key) || []

    children.push(item)
    childrenByParent.set(key, children)
  })

  let visibleIds = null

  if (normalizedQuery) {
    visibleIds = new Set()

    items.forEach((item) => {
      if (!item.name?.toLowerCase().includes(normalizedQuery)) return

      visibleIds.add(String(item.id))

      let parent = item.parent
      while (parent != null && Number(parent) !== 0) {
        visibleIds.add(String(parent))
        parent = itemById.get(String(parent))?.parent
      }
    })
  }

  const result = []

  function walk(parent = null) {
    ;(childrenByParent.get(getDatasetParentKey(parent)) || []).forEach(
      (item) => {
        if (!visibleIds || visibleIds.has(String(item.id))) {
          result.push(item)
          walk(item.id)
        }
      },
    )
  }

  walk()

  return result
}

function isDatasetHotkey(event, settings) {
  return [
    settings.hotKeyDatasetCreate,
    settings.hotKeyDatasetEdit,
    settings.hotKeyDatasetPrev,
    settings.hotKeyDatasetNext,
    settings.hotKeyDatasetRename,
    settings.hotKeyDatasetRemove,
  ].some((code) => isCtrlHotkey(event, code))
}

export default function ArchivePage() {
  const [datasets, setDatasets] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedDataset, setSelectedDataset] = useState(null)
  const [isDetailLoading, setIsDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState('')
  const [datasetValues, setDatasetValues] = useState([])
  const [isValuesLoading, setIsValuesLoading] = useState(false)
  const [valuesError, setValuesError] = useState('')
  const [search, setSearch] = useState('')
  const [contextMenu, setContextMenu] = useState(null)
  const [profileDataset, setProfileDataset] = useState(null)
  const [createParent, setCreateParent] = useState(null)
  const [isInfoOpen, setIsInfoOpen] = useState(
    () => localStorage.getItem('archive.infoOpen') !== 'false',
  )
  const detailRef = useRef(null)
  const [infoWidth, setInfoWidth] = useState(350)
  const [isInfoResizing, setIsInfoResizing] = useState(false)
  const pageRef = useRef(null)
  const [sidebarWidth, setSidebarWidth] = useState(265)
  const [isSidebarResizing, setIsSidebarResizing] = useState(false)
  const viewerRef = useRef(null)
  const [tableWidth, setTableWidth] = useState(30)
  const [isViewerResizing, setIsViewerResizing] = useState(false)
  const selectionRequestRef = useRef(0)
  const [isExportNoticeOpen, setIsExportNoticeOpen] = useState(false)

  useEffect(() => {
    if (!isViewerResizing) return

    function handleMouseMove(event) {
      const rect = viewerRef.current?.getBoundingClientRect()

      if (!rect) return

      const percent = ((event.clientX - rect.left) / rect.width) * 100

      setTableWidth(Math.max(20, Math.min(60, percent)))
    }

    function handleMouseUp() {
      setIsViewerResizing(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isViewerResizing])

  useEffect(() => {
    const authData = getAuthData()
    const unitId =
      authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit ?? 1

    fetchDatasets(unitId)
      .then(setDatasets)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setIsLoading(false))
  }, [])

  async function reloadDatasets() {
    const authData = getAuthData()
    const unitId =
      authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit ?? 1

    setDatasets(await fetchDatasets(unitId))
  }

  useEffect(() => {
    if (!isInfoResizing) return

    function handleMouseMove(event) {
      const rect = detailRef.current?.getBoundingClientRect()

      if (!rect) return

      const maxWidth = Math.min(600, rect.width * 0.4)
      const nextWidth = rect.right - event.clientX

      setInfoWidth(Math.max(260, Math.min(maxWidth, nextWidth)))
    }

    function handleMouseUp() {
      setIsInfoResizing(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isInfoResizing])

  useEffect(() => {
    if (!isSidebarResizing) return

    function handleMouseMove(event) {
      const rect = pageRef.current?.getBoundingClientRect()

      if (!rect) return

      const nextWidth = event.clientX - rect.left
      const maxWidth = rect.width * 0.3

      setSidebarWidth(Math.max(265, Math.min(maxWidth, nextWidth)))
    }

    function handleMouseUp() {
      setIsSidebarResizing(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isSidebarResizing])

  async function handleSelect(item) {
    const requestId = ++selectionRequestRef.current

    setSelectedId(item.id)
    setSelectedDataset(null)
    setDatasetValues([])
    setDetailError('')
    setValuesError('')
    setIsDetailLoading(true)
    setIsValuesLoading(false)

    try {
      const dataset = await fetchDataset(item.id)

      if (requestId !== selectionRequestRef.current) return

      const normalizedDataset = {
        ...dataset,
        proxy: normalizeDatasetProxy(parseDatasetProxy(dataset.proxy)),
      }

      setSelectedDataset(normalizedDataset)

      if (normalizedDataset.proxy?.ids?.length) {
        setIsValuesLoading(true)

        try {
          const values = await fetchDatasetValues(normalizedDataset.proxy)

          if (requestId !== selectionRequestRef.current) return

          setDatasetValues(values)
        } catch (requestError) {
          if (requestId === selectionRequestRef.current) {
            setValuesError(requestError.message)
          }
        } finally {
          if (requestId === selectionRequestRef.current) {
            setIsValuesLoading(false)
          }
        }
      }
    } catch (requestError) {
      if (requestId === selectionRequestRef.current) {
        setDetailError(requestError.message)
      }
    } finally {
      if (requestId === selectionRequestRef.current) {
        setIsDetailLoading(false)
      }
    }
  }
  function handleFilterChange(name, value) {
    setSelectedDataset((current) => ({
      ...current,
      proxy: {
        ...current.proxy,
        [name]: value,
      },
    }))
  }

  async function saveProxyAndReload(proxy) {
    await updateDatasetProxy(selectedDataset.id, proxy)

    const dataset = await fetchDataset(selectedDataset.id)
    const normalizedDataset = {
      ...dataset,
      proxy: normalizeDatasetProxy(parseDatasetProxy(dataset.proxy)),
    }

    setSelectedDataset(normalizedDataset)

    const ids = normalizedDataset.proxy?.ids || []

    setDatasetValues(
      ids.length ? await fetchDatasetValues(normalizedDataset.proxy) : [],
    )
  }

  async function handleApplyFilters() {
    const proxy = {
      ...selectedDataset.proxy,
      dateStart: formatDatasetDate(selectedDataset.proxy.dateStart),
      dateFinish: formatDatasetDate(selectedDataset.proxy.dateFinish),
    }

    setIsValuesLoading(true)
    setValuesError('')

    try {
      await saveProxyAndReload(proxy)
    } catch (requestError) {
      setValuesError(requestError.message)
    } finally {
      setIsValuesLoading(false)
    }
  }

  function handleOpenContextMenu(event, item) {
    setContextMenu({
      x: event.clientX,
      y: event.clientY,
      item,
    })
  }

  function handleContextAction(action, item) {
    setContextMenu(null)

    if (action === 'create') {
      setCreateParent(item)
    }

    if (action === 'edit') {
      setProfileDataset(item)
    }

    if (action === 'remove') {
      handleRemoveDataset(item)
    }
  }

  async function handleCreateDataset(profile) {
    const authData = getAuthData()
    const now = new Date()
    const start = new Date(now)

    start.setHours(start.getHours() - 6)

    const result = await createDataset({
      parent: profile.parentId == null ? null : Number(profile.parentId),
      name: profile.name,
      description: profile.description,
      unit: authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit ?? 1,
      author: authData?.user?.uId ?? authData?.user?.id ?? null,
      proxy: JSON.stringify({
        ids: [],
        names: [],
        values: null,
        level: 0,
        aggregate: 'AVG',
        frequency: 0.5,
        dateStart: formatDatasetDate(start),
        dateFinish: formatDatasetDate(now),
        sort: null,
        page: 0,
        offset: 100,
        where: null,
      }),
    })

    await reloadDatasets()
    setCreateParent(null)

    if (result?.insertId) {
      await handleSelect({ id: result.insertId })
    }
  }

  async function handleUpdateDataset(profile) {
    await updateDatasetProfile(profileDataset.id, profile)
    await reloadDatasets()

    if (selectedId === profileDataset.id) {
      setSelectedDataset((current) => ({
        ...current,
        ...profile,
      }))
    }

    setProfileDataset(null)
  }

  async function handleRemoveDataset(item) {
    const confirmed = window.confirm(
      `Удалить dataset «${item.name}» и все его дочерние элементы?`,
    )

    if (!confirmed) return

    const removedIds = new Set([String(item.id)])
    let hasChanges = true

    while (hasChanges) {
      hasChanges = false

      datasets.forEach((dataset) => {
        if (
          removedIds.has(String(dataset.parent)) &&
          !removedIds.has(String(dataset.id))
        ) {
          removedIds.add(String(dataset.id))
          hasChanges = true
        }
      })
    }

    try {
      await removeDataset(item.id)

      if (removedIds.has(String(selectedId))) {
        setSelectedId(null)
        setSelectedDataset(null)
        setDatasetValues([])
      }

      await reloadDatasets()
    } catch (requestError) {
      setDetailError(requestError.message)
    }
  }

  async function handlePageChange(page) {
    const proxy = {
      ...selectedDataset.proxy,
      page: Math.max(0, page),
    }

    setIsValuesLoading(true)
    setValuesError('')

    try {
      await saveProxyAndReload(proxy)
    } catch (requestError) {
      setValuesError(requestError.message)
    } finally {
      setIsValuesLoading(false)
    }
  }

  function handleExport() {
    if (!datasetValues.length) {
      setIsExportNoticeOpen(true)
      return
    }

    const ids = selectedDataset.proxy?.ids || []
    const names = selectedDataset.proxy?.names || []

    const data = [
      ['time', ...ids.map((id, index) => names[index] || `Параметр ${id}`)],

      ...datasetValues.map((row) => {
        const date = row.time ? new Date(row.time) : ''

        if (date instanceof Date && !Number.isNaN(date.getTime())) {
          date.setMilliseconds(0)
        }

        return [date, ...ids.map((id) => row[id] ?? '')]
      }),
    ]

    const worksheet = XLSX.utils.aoa_to_sheet(data, {
      cellDates: true,
    })

    datasetValues.forEach((_, index) => {
      const cellAddress = XLSX.utils.encode_cell({
        r: index + 1,
        c: 0,
      })

      if (worksheet[cellAddress]) {
        worksheet[cellAddress].z = 'yyyy-mm-dd hh:mm:ss'
      }
    })

    const workbook = XLSX.utils.book_new()

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Аналитика')
    XLSX.writeFile(workbook, `${selectedDataset.name || 'dataset'}.xlsx`)
  }

  function handleInsertParameter(index) {
    const authData = getAuthData()
    const currentIds = selectedDataset.proxy?.ids || []
    const currentNames = selectedDataset.proxy?.names || []

    openDatasetParameterPicker({
      unitId: authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit ?? 1,
      excludedIds: currentIds.map(Number),

      onSelect: (parameter) => {
        const ids = [...currentIds]
        const names = [...currentNames]

        ids.splice(index, 0, parameter.id)
        names.splice(index, 0, parameter.name)

        saveDatasetParameters(ids, names)
      },
    })
  }

  async function saveDatasetParameters(ids, names) {
    const proxy = normalizeDatasetProxy({
      ...selectedDataset.proxy,
      ids,
      names,
    })

    setIsValuesLoading(true)
    setValuesError('')

    setSelectedDataset((current) => ({
      ...current,
      proxy,
    }))

    try {
      await updateDatasetProxy(selectedDataset.id, proxy)

      setDatasets((items) =>
        items.map((item) =>
          String(item.id) === String(selectedDataset.id)
            ? { ...item, proxy }
            : item,
        ),
      )

      setDatasetValues([])
    } catch (requestError) {
      setValuesError(requestError.message)
    } finally {
      setIsValuesLoading(false)
    }
  }

  function handleRemoveParameter(index) {
    const ids = [...(selectedDataset.proxy?.ids || [])]
    const names = [...(selectedDataset.proxy?.names || [])]

    ids.splice(index, 1)
    names.splice(index, 1)

    saveDatasetParameters(ids, names)
  }

  function handleReplaceParameter(index) {
    const authData = getAuthData()
    const currentIds = selectedDataset.proxy?.ids || []

    openDatasetParameterPicker({
      unitId: authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit ?? 1,
      excludedIds: currentIds
        .filter((_, currentIndex) => currentIndex !== index)
        .map(Number),
      onSelect: (parameter) => {
        const ids = [...currentIds]
        const names = [...(selectedDataset.proxy?.names || [])]

        ids[index] = parameter.id
        names[index] = parameter.name

        saveDatasetParameters(ids, names)
      },
    })
  }

  async function handleUpdateDatasetInfo(attr) {
    const profile = {
      name:
        typeof attr.name === 'string' ? attr.name : selectedDataset.name || '',
      description:
        typeof attr.description === 'string'
          ? attr.description
          : selectedDataset.description || '',
    }

    try {
      await updateDatasetProfile(selectedDataset.id, profile)

      setSelectedDataset((current) => ({
        ...current,
        ...profile,
      }))

      setDatasets((items) =>
        items.map((item) =>
          String(item.id) === String(selectedDataset.id)
            ? { ...item, ...profile }
            : item,
        ),
      )

      setDetailError('')
    } catch (requestError) {
      setDetailError(requestError.message)
    }
  }

  function handleCloseDataset() {
    selectionRequestRef.current += 1
    setIsDetailLoading(false)
    setIsValuesLoading(false)
    setSelectedId(null)
    setSelectedDataset(null)
    setDatasetValues([])
    setDetailError('')
    setValuesError('')
  }

  function handleToggleInfo() {
    setIsInfoOpen((current) => {
      const next = !current
      localStorage.setItem('archive.infoOpen', String(next))
      return next
    })
  }

  useEffect(() => {
    function handleKeyDown(event) {
      const settings = getApplicationSettings()

      if (!isDatasetHotkey(event, settings)) return

      event.preventDefault()

      if (isEditableTarget(event.target)) return

      const orderedDatasets = getOrderedDatasetItems(datasets, search)
      const currentIndex = orderedDatasets.findIndex(
        (item) => String(item.id) === String(selectedId),
      )

      function selectByIndex(index) {
        const nextDataset = orderedDatasets[index]

        if (!nextDataset) return

        handleSelect(nextDataset)
      }

      if (isCtrlHotkey(event, settings.hotKeyDatasetCreate)) {
        setCreateParent(selectedDataset ?? {})
        return
      }

      if (isCtrlHotkey(event, settings.hotKeyDatasetEdit)) {
        if (!selectedDataset) return

        setProfileDataset(selectedDataset)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeyDatasetRename)) {
        if (!selectedDataset) return

        setProfileDataset(selectedDataset)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeyDatasetRemove)) {
        if (!selectedDataset) return

        handleRemoveDataset(selectedDataset)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeyDatasetPrev)) {
        selectByIndex(currentIndex > 0 ? currentIndex - 1 : 0)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeyDatasetNext)) {
        selectByIndex(
          currentIndex >= 0
            ? Math.min(currentIndex + 1, orderedDatasets.length - 1)
            : 0,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown, true)

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [datasets, search, selectedId, selectedDataset])

  return (
    <section
      ref={pageRef}
      className={`archive-page ${
        isSidebarResizing ? 'archive-page--resizing' : ''
      }`}
      style={{ '--archive-sidebar-width': `${sidebarWidth}px` }}
    >
      <aside className="archive-sidebar">
        <div
          className="archive-sidebar__resizer"
          onMouseDown={(event) => {
            event.preventDefault()
            setIsSidebarResizing(true)
          }}
        />
        <input
          className="archive-search"
          type="search"
          placeholder="Поиск"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div
          className="archive-list"
          onContextMenu={(event) => {
            event.preventDefault()
            event.stopPropagation()

            setContextMenu({
              x: event.clientX,
              y: event.clientY,
              item: {},
            })
          }}
        >
          {isLoading && <Loader />}
          {error && <p>{error}</p>}

          {!isLoading && !error && (
            <DatasetTree
              items={datasets}
              selectedId={selectedId}
              onSelect={handleSelect}
              query={search}
              onContextMenu={handleOpenContextMenu}
            />
          )}
        </div>
      </aside>

      {isDetailLoading && <Loader />}

      {detailError && <p>{detailError}</p>}

      {selectedDataset ? (
        <article
          className={`archive-detail ${
            isInfoOpen ? '' : 'archive-detail--info-hidden'
          } ${isInfoResizing ? 'archive-detail--resizing' : ''}`}
          ref={detailRef}
          style={{ '--archive-info-width': `${infoWidth}px` }}
        >
          <section className="archive-detail__main">
            <DatasetTopBar
              dataset={selectedDataset}
              onBack={handleCloseDataset}
              onToggleInfo={handleToggleInfo}
              onEdit={() => setProfileDataset(selectedDataset)}
            />
            {/* <p>{selectedDataset.description || 'Описание отсутствует'}</p>
            <p>Параметров: {selectedDataset.proxy?.ids?.length || 0}</p> */}
            <DatasetFilters
              proxy={selectedDataset.proxy}
              onChange={handleFilterChange}
              onApply={handleApplyFilters}
              onPrevPage={() =>
                handlePageChange((selectedDataset.proxy.page ?? 0) - 1)
              }
              onNextPage={() =>
                handlePageChange((selectedDataset.proxy.page ?? 0) + 1)
              }
              onExport={handleExport}
            />
            {isValuesLoading && <Loader />}

            {valuesError && <p>{valuesError}</p>}

            {!isValuesLoading && !valuesError && (
              <div
                ref={viewerRef}
                className={`archive-viewer ${
                  isViewerResizing ? 'archive-viewer--resizing' : ''
                }`}
                style={{ '--archive-table-width': `${tableWidth}%` }}
              >
                <div className="archive-viewer__table">
                  <DatasetTable
                    rows={datasetValues}
                    proxy={selectedDataset.proxy}
                    onInsertParameter={handleInsertParameter}
                    onReplaceParameter={handleReplaceParameter}
                    onRemoveParameter={handleRemoveParameter}
                  />
                </div>

                <div
                  className="archive-viewer__resizer"
                  onMouseDown={(event) => {
                    event.preventDefault()
                    setIsViewerResizing(true)
                  }}
                />

                <div className="archive-viewer__chart">
                  <DatasetChart
                    rows={datasetValues}
                    proxy={selectedDataset.proxy}
                  />
                </div>
              </div>
            )}
          </section>

          <DatasetInfoPanel
            dataset={selectedDataset}
            onResizeStart={(event) => {
              event.preventDefault()
              setIsInfoResizing(true)
            }}
            onUpdate={handleUpdateDatasetInfo}
          />
        </article>
      ) : (
        !isDetailLoading &&
        !detailError && (
          <div className="archive-empty-state">
            <p>Выберите набор данных из списка</p>
          </div>
        )
      )}

      {contextMenu && (
        <DatasetContextMenu
          menu={contextMenu}
          onAction={handleContextAction}
          onClose={() => setContextMenu(null)}
        />
      )}

      {createParent && (
        <DatasetProfileModal
          dataset={null}
          parent={createParent}
          title="Новый dataset"
          onClose={() => setCreateParent(null)}
          onSave={handleCreateDataset}
        />
      )}

      {profileDataset && (
        <DatasetProfileModal
          dataset={profileDataset}
          title="Редактирование dataset"
          onClose={() => setProfileDataset(null)}
          onSave={handleUpdateDataset}
        />
      )}

      <Modal
        isOpen={isExportNoticeOpen}
        title="Экспорт невозможен"
        onClose={() => setIsExportNoticeOpen(false)}
      >
        <div className="archive-export-notice">
          <img
            className="archive-export-notice__icon"
            src={exportErrorIcon}
            alt=""
          />
          <p>За выбранный период данные отсутствуют.</p>
        </div>
      </Modal>
    </section>
  )
}
