import SchemeViewer from '../../schemes/ui/SchemeViewer'

function normalizeGroups(parameters) {
  if (Array.isArray(parameters)) {
    return [
      {
        id: 'parameters',
        name: 'Параметры',
        items: parameters,
      },
    ]
  }

  return Object.entries(parameters || {}).map(([id, group]) => ({
    id,
    name: group?.name || id,
    items: Array.isArray(group?.items)
      ? group.items
      : Object.values(group?.items || {}),
  }))
}

function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  return String(value)
}

export default function EquipmentOverview({ scheme, parameters }) {
  const groups = normalizeGroups(parameters)

  return (
    <div className="equipment-overview">
      <section className="equipment-overview__scheme">
        {scheme ? (
          <SchemeViewer model={scheme.data} proxy={scheme.proxy} />
        ) : (
          <p className="equipment-detail__placeholder">Схема не назначена</p>
        )}
      </section>

      <section className="equipment-overview__parameters">
        {groups.length ? (
          groups.map((group) => (
            <details className="equipment-overview__group" key={group.id} open>
              <summary>{group.name}</summary>

              <div className="equipment-overview__table">
                <div className="equipment-overview__row equipment-overview__row--header">
                  <span>ID</span>
                  <span>Параметр</span>
                  <span>Свойство</span>
                  <span>Тип</span>
                  <span>Ед.</span>
                </div>

                {group.items.map((item, index) => (
                  <div
                    className="equipment-overview__row"
                    key={item.parameterId ?? item.id ?? index}
                  >
                    <span>{formatValue(item.parameterId ?? item.id)}</span>
                    <span>{formatValue(item.parameter ?? item.name)}</span>
                    <span>{formatValue(item.property)}</span>
                    <span>{formatValue(item.type)}</span>
                    <span>{formatValue(item.unit)}</span>
                  </div>
                ))}
              </div>
            </details>
          ))
        ) : (
          <p className="equipment-detail__placeholder">Параметры отсутствуют</p>
        )}
      </section>
    </div>
  )
}
