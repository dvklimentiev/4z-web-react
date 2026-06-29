import { useEffect, useRef, useState } from 'react'
import SchemeEmptyState from '../features/schemes/ui/SchemeEmptyState'
import '../features/schemes/ui/schemes.css'
import SchemeTree from '../features/schemes/ui/SchemeTree'
import SchemeDetail from '../features/schemes/ui/SchemeDetail'
import {
  createScheme,
  fetchScheme,
  fetchSchemes,
  removeScheme,
  updateSchemeProfile,
  updateSchemeModel,
} from '../features/schemes/api/schemesApi'
import { getAuthData } from '../features/auth/model/authStorage'
import SchemeProfileModal from '../features/schemes/ui/SchemeProfileModal'
import SchemeContextMenu from '../features/schemes/ui/SchemeContextMenu'
import SchemeEditor from '../features/schemes/ui/SchemeEditor'
import Loader from '../shared/ui/loader/Loader'
import { openSchemeDataSourceWindow } from '../features/schemes/ui/openSchemeDataSourceWindow'
import { openSchemeExportWindow } from '../features/schemes/ui/openSchemeExportWindow'
import { getApplicationSettings } from '../features/settings/model/settingsStorage'
import { isCtrlHotkey, isEditableTarget } from '../shared/lib/hotkeys'

const ROOT_KEY = '__root__'

function getParentKey(parent) {
  return parent == null ? ROOT_KEY : String(parent)
}

function getOrderedSchemeItems(items, query) {
  const normalizedQuery = query.trim().toLowerCase()
  const childrenByParent = new Map()
  const itemById = new Map()

  items.forEach((item) => {
    itemById.set(String(item.id), item)

    const key = getParentKey(item.parent)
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
      while (parent != null) {
        visibleIds.add(String(parent))
        parent = itemById.get(String(parent))?.parent
      }
    })
  }

  const result = []

  function walk(parent = null) {
    ;(childrenByParent.get(getParentKey(parent)) || []).forEach((item) => {
      if (!visibleIds || visibleIds.has(String(item.id))) {
        result.push(item)
        walk(item.id)
      }
    })
  }

  walk()

  return result
}

function isSchemeHotkey(event, settings) {
  return [
    settings.hotKeySchemeCreate,
    settings.hotKeySchemeEdit,
    settings.hotKeySchemePrev,
    settings.hotKeySchemeNext,
    settings.hotKeySchemeRename,
    settings.hotKeySchemeRemove,
  ].some((code) => isCtrlHotkey(event, code))
}

export default function SchemesPage() {
  const [schemes, setSchemes] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [selectedScheme, setSelectedScheme] = useState(null)
  const [detailError, setDetailError] = useState('')
  const [isDetailLoading, setIsDetailLoading] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createParentScheme, setCreateParentScheme] = useState(null)
  const [contextMenu, setContextMenu] = useState(null)
  const [editorScheme, setEditorScheme] = useState(null)
  const pageRef = useRef(null)
  const dataSourceWindowRef = useRef(null)
  const [sidebarWidth, setSidebarWidth] = useState(265)
  const [isSidebarResizing, setIsSidebarResizing] = useState(false)

  function closeDataSourceWindow() {
    dataSourceWindowRef.current?.close?.()
    dataSourceWindowRef.current = null

    document
      .querySelectorAll(
        '.scheme-data-source-window, .scheme-parameter-picker-window',
      )
      .forEach((element) => element.remove())
  }

  function getUnitId() {
    const authData = getAuthData()

    return authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit ?? 1
  }

  function handleOpenContextMenu(event, item = null) {
    event.preventDefault()
    event.stopPropagation()

    setContextMenu({
      x: event.clientX,
      y: event.clientY,
      item,
    })
  }

  async function handleContextAction(action, item) {
    setContextMenu(null)

    if (!item) {
      if (action === 'create') {
        setCreateParentScheme(null)
        setIsCreateOpen(true)
      }

      return
    }

    let scheme = selectedId === item.id ? selectedScheme : null

    if (!scheme) {
      scheme = await fetchScheme(item.id)
      setSelectedId(item.id)
      setSelectedScheme(scheme)
    }

    if (action === 'create') {
      setCreateParentScheme(scheme)
      setIsCreateOpen(true)
    }

    if (action === 'rename') {
      setIsProfileOpen(true)
    }

    if (action === 'remove') {
      await handleRemoveScheme(scheme)
    }

    if (action === 'edit') {
      setEditorScheme(scheme)
    }
  }

  async function handleSaveSchemeModel(model) {
    await updateSchemeModel(editorScheme.id, model, editorScheme.proxy)

    const updatedScheme = await fetchScheme(editorScheme.id)

    if (selectedId === updatedScheme.id) {
      setSelectedScheme(updatedScheme)
    }
    closeDataSourceWindow()
  }

  function handleOpenDataSource(node) {
    // const authData = getAuthData()

    closeDataSourceWindow()

    dataSourceWindowRef.current = openSchemeDataSourceWindow({
      node,
      proxy: editorScheme.proxy,
      // unitId: authData?.unit?.id ?? authData?.unit ?? 1,
      unitId: getUnitId(),
      onSave: (proxy) => {
        setEditorScheme((current) =>
          current ? { ...current, proxy } : current,
        )
      },
    })
  }

  function handleExportScheme(model) {
    openSchemeExportWindow({
      ...editorScheme,
      data: model,
    })
  }

  async function reloadSchemes() {
    // const authData = getAuthData()
    const unitId = getUnitId()

    setSchemes(await fetchSchemes(unitId))
  }

  async function handleCreateScheme(profile) {
    const authData = getAuthData()

    const result = await createScheme({
      parent: createParentScheme?.id ?? null,
      name: profile.name,
      description: profile.description,
      // unit: authData?.unit?.id ?? authData?.unit ?? selectedScheme.unit,
      unit: getUnitId(),
      author: authData?.user?.uId ?? createParentScheme?.author,
    })

    await reloadSchemes()
    setIsCreateOpen(false)
    setCreateParentScheme(null)

    if (result?.insertId) {
      await handleSelectScheme({ id: result.insertId })
    }
  }

  async function handleRemoveScheme(scheme = selectedScheme) {
    const confirmed = window.confirm(
      `Удалить схему «${scheme.name}» и все её дочерние элементы?`,
    )

    if (!confirmed) {
      return
    }

    try {
      await removeScheme(scheme.id)
      handleCloseDetail()
      await reloadSchemes()
    } catch (requestError) {
      setDetailError(requestError.message)
    }
  }

  async function handleSaveProfile(profile) {
    await updateSchemeProfile(selectedScheme.id, profile)

    const updatedScheme = await fetchScheme(selectedScheme.id)

    setSelectedScheme(updatedScheme)
    setSchemes((items) =>
      items.map((item) =>
        item.id === selectedScheme.id ? { ...item, ...profile } : item,
      ),
    )
    setIsProfileOpen(false)
  }

  async function handleUpdateSchemeInfo(attr) {
    if (!selectedScheme) {
      return
    }

    const profile = {
      name:
        typeof attr.name === 'string' ? attr.name : selectedScheme.name || '',
      description:
        typeof attr.description === 'string'
          ? attr.description
          : selectedScheme.description || '',
    }

    try {
      await updateSchemeProfile(selectedScheme.id, profile)

      const updatedScheme = await fetchScheme(selectedScheme.id)

      setSelectedScheme(updatedScheme)
      setDetailError('')

      setSchemes((items) =>
        items.map((item) =>
          String(item.id) === String(updatedScheme.id)
            ? { ...item, ...updatedScheme }
            : item,
        ),
      )
    } catch (requestError) {
      setDetailError(requestError.message)
    }
  }

  async function handleSelectScheme(scheme) {
    setSelectedId(scheme.id)
    setDetailError('')
    setIsDetailLoading(true)

    try {
      setSelectedScheme(await fetchScheme(scheme.id))
    } catch (requestError) {
      setDetailError(requestError.message)
    } finally {
      setIsDetailLoading(false)
    }
  }

  function handleCloseDetail() {
    setSelectedId(null)
    setSelectedScheme(null)
    setDetailError('')
  }

  useEffect(() => {
    fetchSchemes(getUnitId())
      // fetchSchemes()
      .then(setSchemes)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => {
    if (!isSidebarResizing) {
      return
    }

    function handleMouseMove(event) {
      const pageRect = pageRef.current?.getBoundingClientRect()

      if (!pageRect) {
        return
      }

      const nextWidth = event.clientX - pageRect.left
      const maxWidth = pageRect.width * 0.3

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

  useEffect(() => {
    function handleKeyDown(event) {
      const settings = getApplicationSettings()

      if (!isSchemeHotkey(event, settings)) return

      event.preventDefault()

      if (isEditableTarget(event.target)) return
      const orderedSchemes = getOrderedSchemeItems(schemes, search)
      const currentIndex = orderedSchemes.findIndex(
        (item) => String(item.id) === String(selectedId),
      )

      function selectByIndex(index) {
        const nextScheme = orderedSchemes[index]

        if (!nextScheme) return

        event.preventDefault()
        handleSelectScheme(nextScheme)
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeCreate)) {
        event.preventDefault()
        setCreateParentScheme(selectedScheme ?? null)
        setIsCreateOpen(true)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeEdit)) {
        if (!selectedScheme) return

        event.preventDefault()
        setEditorScheme(selectedScheme)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeRename)) {
        if (!selectedScheme) return

        event.preventDefault()
        setIsProfileOpen(true)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeRemove)) {
        if (!selectedScheme) return

        event.preventDefault()
        handleRemoveScheme(selectedScheme)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemePrev)) {
        selectByIndex(currentIndex > 0 ? currentIndex - 1 : 0)
        return
      }

      if (isCtrlHotkey(event, settings.hotKeySchemeNext)) {
        selectByIndex(
          currentIndex >= 0
            ? Math.min(currentIndex + 1, orderedSchemes.length - 1)
            : 0,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown, true)

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [schemes, search, selectedId, selectedScheme])

  return (
    <section
      ref={pageRef}
      className={`schemes-page ${
        isSidebarResizing ? 'schemes-page--resizing' : ''
      }`}
      style={{ '--schemes-sidebar-width': `${sidebarWidth}px` }}
    >
      <aside className="schemes-sidebar">
        <div
          className="schemes-sidebar__resizer"
          onMouseDown={(event) => {
            event.preventDefault()
            setIsSidebarResizing(true)
          }}
        />
        <input
          className="schemes-search"
          type="search"
          placeholder="Поиск"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div
          className="schemes-list"
          onContextMenu={(event) => handleOpenContextMenu(event)}
        >
          {isLoading && <Loader />}
          {error && <p>{error}</p>}

          {!isLoading && !error && (
            <SchemeTree
              items={schemes}
              query={search}
              selectedId={selectedId}
              onSelect={handleSelectScheme}
              onContextMenu={handleOpenContextMenu}
            />
          )}
        </div>
      </aside>

      {isDetailLoading && <Loader className="scheme-detail-state" />}

      {detailError && <p className="scheme-detail-state">{detailError}</p>}

      {selectedScheme ? (
        <div className="scheme-detail-wrap">
          <SchemeDetail
            scheme={selectedScheme}
            onBack={handleCloseDetail}
            onEdit={() => setEditorScheme(selectedScheme)}
            onUpdate={handleUpdateSchemeInfo}
          />

          {isDetailLoading && (
            <div className="scheme-detail-overlay">
              <Loader />
            </div>
          )}
        </div>
      ) : (
        !isDetailLoading && !detailError && <SchemeEmptyState />
      )}

      {isProfileOpen && selectedScheme && (
        <SchemeProfileModal
          key={selectedScheme.id}
          scheme={selectedScheme}
          onClose={() => setIsProfileOpen(false)}
          onSave={handleSaveProfile}
        />
      )}

      {isCreateOpen && (
        <SchemeProfileModal
          scheme={{ name: '', description: '' }}
          title={
            createParentScheme
              ? `Новая схема в «${createParentScheme.name}»`
              : 'Новая схема'
          }
          onClose={() => {
            setCreateParentScheme(null)
            setIsCreateOpen(false)
          }}
          onSave={handleCreateScheme}
        />
      )}

      {contextMenu && (
        <SchemeContextMenu
          menu={contextMenu}
          onAction={handleContextAction}
          onClose={() => setContextMenu(null)}
        />
      )}

      {editorScheme && (
        <SchemeEditor
          scheme={editorScheme}
          onClose={() => {
            closeDataSourceWindow()
            setEditorScheme(null)
          }}
          onSave={handleSaveSchemeModel}
          onDataSource={handleOpenDataSource}
          onExport={handleExportScheme}
        />
      )}
    </section>
  )
}
