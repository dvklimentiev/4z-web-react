import { useState } from 'react'
import { useTranslation } from '../../../../../shared/lib/localization'
import MalfunctionCreateForm from '../../create-form/ui/MalfunctionCreateForm'
import MalfunctionList from '../../list/ui/MalfunctionList'
import MalfunctionTypeCreateForm from '../../../../malfunction-types/components/create-form/ui/MalfunctionTypeCreateForm'
import MalfunctionTypeList from '../../../../malfunction-types/components/list/ui/MalfunctionTypeList'
import './malfunctionPanel.css'

export default function MalfunctionPanel({
  unitId,
  unitName,
  equipmentId,
  equipmentName,
  initialMalfunctionId = null,
  isAdmin,
}) {
  const { t } = useTranslation()
  const [mode, setMode] = useState('list')
  const [refreshKey, setRefreshKey] = useState(0)
  const [typeRefreshKey, setTypeRefreshKey] = useState(0)
  const [selectedTypeId, setSelectedTypeId] = useState(null)

  function handleCreated() {
    setRefreshKey((current) => current + 1)
    setMode('list')
  }

  function handleTypeSaved() {
    setTypeRefreshKey((current) => current + 1)
    setSelectedTypeId(null)
    setMode('types')
  }

  function handleTypeEdit(typeId) {
    setSelectedTypeId(typeId)
    setMode('editType')
  }

  if (mode === 'create') {
    return (
      <section className="malfunction-panel">
        {isAdmin && (
          <div className="malfunction-panel__toolbar">
            <button
              type="button"
              className="malfunction-panel__create malfunction-panel__create--type"
              onClick={() => setMode('types')}
            >
              {t('malfunctionTypes.actions.open')}
            </button>
          </div>
        )}

        <div className="malfunction-panel__view">
          <MalfunctionCreateForm
            isActive
            unitId={unitId}
            equipmentId={equipmentId}
            onSuccess={handleCreated}
            onCancel={() => setMode('list')}
          />
        </div>
      </section>
    )
  }

  if (mode === 'types' && isAdmin) {
    return (
      <div className="malfunction-panel__view">
        <MalfunctionTypeList
          isActive
          unitId={unitId}
          refreshKey={typeRefreshKey}
          onAdd={() => {
            setSelectedTypeId(null)
            setMode('createType')
          }}
          onEdit={handleTypeEdit}
          onBack={() => setMode('list')}
        />
      </div>
    )
  }

  if ((mode === 'createType' || mode === 'editType') && isAdmin) {
    return (
      <div className="malfunction-panel__view">
        <MalfunctionTypeCreateForm
          unitId={unitId}
          typeId={mode === 'editType' ? selectedTypeId : null}
          onSuccess={handleTypeSaved}
          onCancel={() => setMode('types')}
        />
      </div>
    )
  }

  return (
    <section className="malfunction-panel malfunction-panel__view">
      <div className="malfunction-panel__toolbar">
        {isAdmin && (
          <button
            type="button"
            className="malfunction-panel__create malfunction-panel__create--type"
            onClick={() => setMode('types')}
          >
            {t('malfunctionTypes.actions.open')}
          </button>
        )}
        <button
          type="button"
          className="malfunction-panel__create"
          onClick={() => setMode('create')}
        >
          {t('malfunctions.actions.add')}
        </button>
      </div>

      <MalfunctionList
        isActive
        unitId={unitId}
        unitName={unitName}
        equipmentId={equipmentId}
        equipmentName={equipmentName}
        initialMalfunctionId={initialMalfunctionId}
        refreshKey={refreshKey}
      />
    </section>
  )
}
