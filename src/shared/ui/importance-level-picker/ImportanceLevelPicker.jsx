import './importanceLevelPicker.css'

const levels = Array.from({ length: 10 }, (_, index) => index)

export default function ImportanceLevelPicker({
  value,
  label,
  onChange,
  disabled = false,
}) {
  const selectedLevel = value === '' ? -1 : Number(value)

  return (
    <div
      className="importance-level-picker"
      role="radiogroup"
      aria-label={label}
    >
      <div className="importance-level-picker__circles">
        {levels.map((level) => {
          const displayLevel = level + 1

          return (
            <button
              key={level}
              type="button"
              role="radio"
              aria-checked={selectedLevel === level}
              aria-label={`${label}: ${displayLevel}`}
              title={`${displayLevel}`}
              disabled={disabled}
              className={[
                'importance-level-picker__circle',
                selectedLevel >= level
                  ? 'importance-level-picker__circle--filled'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => onChange(String(level))}
            />
          )
        })}
      </div>

      <span className="importance-level-picker__value">
        {levels.includes(selectedLevel) ? selectedLevel + 1 : '—'}
      </span>
    </div>
  )
}
