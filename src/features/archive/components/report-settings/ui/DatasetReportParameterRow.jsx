import { useId } from 'react'

export default function DatasetReportParameterRow({
  parameter,
  disabled = false,
  onIncludedChange,
  onDisplayNameChange,
}) {
  const checkboxId = useId()
  const nameInputId = useId()

  const parameterId = parameter?.id ?? null

  const originalName =
    typeof parameter?.originalName === 'string' && parameter.originalName.trim()
      ? parameter.originalName
      : `Параметр ${parameterId ?? '—'}`

  const displayName =
    typeof parameter?.displayName === 'string' ? parameter.displayName : ''

  const isIncluded = Boolean(parameter?.isIncluded)

  return (
    <div
      className={
        isIncluded
          ? 'dataset-report-parameter'
          : 'dataset-report-parameter dataset-report-parameter--excluded'
      }
    >
      <label
        className="dataset-report-parameter__selector"
        htmlFor={checkboxId}
      >
        <input
          id={checkboxId}
          type="checkbox"
          checked={isIncluded}
          disabled={disabled}
          onChange={(event) =>
            onIncludedChange?.(parameterId, event.target.checked)
          }
        />

        <span>{originalName}</span>
      </label>

      <label className="dataset-report-parameter__name" htmlFor={nameInputId}>
        <span>Название в отчёте</span>

        <input
          id={nameInputId}
          type="text"
          value={displayName}
          disabled={disabled || !isIncluded}
          onChange={(event) =>
            onDisplayNameChange?.(parameterId, event.target.value)
          }
        />
      </label>
    </div>
  )
}
