import { useEffect, useState } from 'react'
import './modal.css'
import { useTranslation } from '../../lib/localization'

const ANIMATION_DURATION = 180

export default function Modal({
  isOpen,
  title,
  children,
  onClose,
  size = 'sm',
  showDefaultAction = true,
  overlayClassName = '',
}) {
  const { t } = useTranslation()
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    let timer

    const frame = requestAnimationFrame(() => {
      if (isOpen) {
        setShouldRender(true)
        setIsClosing(false)
        return
      }

      if (shouldRender) {
        setIsClosing(true)

        timer = setTimeout(() => {
          setShouldRender(false)
          setIsClosing(false)
        }, ANIMATION_DURATION)
      }
    })

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [isOpen, shouldRender])

  if (!shouldRender) {
    return null
  }

  const overlayClasses = [
    'ui-modal',
    isClosing ? 'ui-modal--closing' : '',
    overlayClassName,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={overlayClasses}>
      <div className={`ui-modal__dialog ui-modal__dialog--${size}`}>
        {onClose && (
          <button
            type="button"
            className="ui-modal__close"
            onClick={onClose}
            aria-label={t('common.actions.close')}
            title={t('common.actions.close')}
          >
            ×
          </button>
        )}
        {title && <h2 className="ui-modal__title">{title}</h2>}

        {children}

        {onClose && showDefaultAction && (
          <button type="button" className="ui-modal__button" onClick={onClose}>
            {t('common.actions.confirm')}
          </button>
        )}
      </div>
    </div>
  )
}
