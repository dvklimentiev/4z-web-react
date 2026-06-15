import { useEffect, useRef, useState } from 'react'
import {
  fetchEquipment,
  fetchEquipmentTree,
  fetchSensor,
} from '../features/equipments/api/equipmentsApi'
import EquipmentDetail from '../features/equipments/ui/EquipmentDetail'
import EquipmentEmptyState from '../features/equipments/ui/EquipmentEmptyState'
import EquipmentTree from '../features/equipments/ui/EquipmentTree'
import '../features/equipments/ui/equipments.css'
import Loader from '../shared/ui/loader/Loader'
import { getAuthData } from '../features/auth/model/authStorage'

export default function EquipmentsPage() {
  const [equipments, setEquipments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)
  const [detail, setDetail] = useState(null)
  const [detailError, setDetailError] = useState('')
  const [isDetailLoading, setIsDetailLoading] = useState(false)
  const [search, setSearch] = useState('')
  const pageRef = useRef(null)
  const [sidebarWidth, setSidebarWidth] = useState(265)
  const [isResizing, setIsResizing] = useState(false)

  function getUnitId() {
    const authData = getAuthData()

    return authData?.unit?.id ?? authData?.unit ?? authData?.user?.unit ?? 1
  }

  useEffect(() => {
    // fetchEquipmentTree()
    fetchEquipmentTree(getUnitId())
      .then(setEquipments)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => {
    if (!isResizing) {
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
      setIsResizing(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing])

  async function handleSelect(item, type) {
    setSelected({ id: item.id, type })
    setDetail(null)
    setDetailError('')
    setIsDetailLoading(true)

    try {
      const data =
        type === 'equipment'
          ? await fetchEquipment(item.id)
          : await fetchSensor(item.id)

      setDetail(data)
    } catch (requestError) {
      setDetailError(requestError.message)
    } finally {
      setIsDetailLoading(false)
    }
  }

  function handleCloseDetail() {
    setSelected(null)
    setDetail(null)
    setDetailError('')
    setIsDetailLoading(false)
  }

  return (
    <section
      ref={pageRef}
      className={`equipments-page ${
        isResizing ? 'equipments-page--resizing' : ''
      }`}
      style={{ '--equipments-sidebar-width': `${sidebarWidth}px` }}
    >
      <aside className="equipments-sidebar">
        <div
          className="equipments-sidebar__resizer"
          onMouseDown={(event) => {
            event.preventDefault()
            setIsResizing(true)
          }}
        />
        <input
          className="equipments-search"
          type="search"
          placeholder="Поиск"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="equipments-list">
          {isLoading && <Loader />}
          {error && <p>{error}</p>}

          {!isLoading && !error && (
            <EquipmentTree
              items={equipments}
              query={search}
              selectedId={selected?.id}
              onSelect={handleSelect}
            />
          )}
        </div>
      </aside>

      {isDetailLoading && <Loader className="equipment-detail-state" />}

      {detailError && <p>{detailError}</p>}

      {detail ? (
        <EquipmentDetail
          key={`${selected.type}:${selected.id}`}
          data={detail}
          type={selected.type}
          onClose={handleCloseDetail}
        />
      ) : (
        !isDetailLoading && !detailError && <EquipmentEmptyState />
      )}
    </section>
  )
}
