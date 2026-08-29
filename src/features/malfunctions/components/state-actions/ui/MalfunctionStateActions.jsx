import { useTranslation } from '../../../../../shared/lib/localization'
import MalfunctionState from '../../../model/data/MalfunctionState'
import './malfunctionStateActions.css'

const ACTIONS = [
  {
    state: MalfunctionState.IN_PROGRESS,
    labelKey: 'malfunctions.stateActions.inProgress',
    modifier: 'progress',
  },
  {
    state: MalfunctionState.RESOLVED,
    labelKey: 'malfunctions.stateActions.resolved',
    modifier: 'resolved',
  },
  {
    state: MalfunctionState.CLOSED,
    labelKey: 'malfunctions.stateActions.closed',
    modifier: 'closed',
  },
]

export default function MalfunctionStateActions({
  currentState,
  isUpdating = false,
  compact = false,
  onChange,
}) {
  const { t } = useTranslation()

  return (
    <div
      className={
        compact
          ? 'malfunction-state-actions malfunction-state-actions--compact'
          : 'malfunction-state-actions'
      }
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => event.stopPropagation()}
    >
      {ACTIONS.map((action) => {
        const isCurrent = currentState === action.state

        return (
          <button
            key={action.state}
            type="button"
            className={`malfunction-state-actions__button malfunction-state-actions__button--${action.modifier}`}
            aria-pressed={isCurrent}
            disabled={isUpdating || isCurrent}
            onClick={() => onChange?.(action.state)}
          >
            {t(action.labelKey)}
          </button>
        )
      })}
    </div>
  )
}
