import { useMemo, useSyncExternalStore } from 'react'
import strokeBackIcon from '../../../../../assets/img/svg/stroke-back.svg'
import EquipmentDetailManager from '../model/EquipmentDetailManager'
import EquipmentDetailPresenter from '../presenter/EquipmentDetailPresenter'

export default function EquipmentDetail({ data, type, onClose }) {
  const manager = useMemo(() => new EquipmentDetailManager(), [])

  const presenter = useMemo(
    () =>
      new EquipmentDetailPresenter({
        manager,
        type,
        data,
      }),
    [manager, type, data],
  )

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  const tabs = presenter.getTabs()
  const rows = presenter.getRows(state.activeTab)

  return (
    <article className="equipment-detail">
      <header className="equipment-detail__header">
        <button
          className="equipment-detail__back"
          type="button"
          onClick={onClose}
          aria-label="Назад"
        >
          <img src={strokeBackIcon} alt="" />
        </button>

        <h2>{data.name || 'Без названия'}</h2>
      </header>

      <nav className="equipment-detail__tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={
              state.activeTab === tab.id
                ? 'equipment-detail__tab equipment-detail__tab--active'
                : 'equipment-detail__tab'
            }
            type="button"
            onClick={() => presenter.changeTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="equipment-detail__content">
        {rows.length > 0 ? (
          <PropertyList rows={rows} />
        ) : (
          <p className="equipment-detail__placeholder">
            {presenter.getPlaceholder(state.activeTab)}
          </p>
        )}
      </div>
    </article>
  )
}

function PropertyList({ rows }) {
  return (
    <dl className="equipment-detail__properties">
      {rows.map((row) => (
        <div className="equipment-detail__property" key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
