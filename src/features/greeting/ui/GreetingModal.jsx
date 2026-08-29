import { useState } from 'react'
import backIcon from '../../../assets/global/back.svg'
import './greeting.css'
import helloListIcon from '../../../assets/greeting/list-marker.svg'
import welcomeImage from '../../../assets/greeting/welcome.svg'
import { useTranslation } from '../../../shared/lib/localization'

export default function GreetingModal({ onClose }) {
  const { t } = useTranslation()
  const [doNotShowAgain, setDoNotShowAgain] = useState(false)

  function handleClose() {
    onClose?.(doNotShowAgain)
  }

  return (
    <div className="greeting-modal">
      <section className="greeting-modal__window">
        <header className="greeting-modal__header">
          <button
            type="button"
            className="greeting-modal__back"
            onClick={handleClose}
            aria-label={t('greeting.close')}
            title={t('greeting.close')}
          >
            <img src={backIcon} alt="" />
          </button>

          <span>{t('greeting.welcome')}</span>
        </header>

        <div className="greeting-modal__body">
          <div className="greeting-modal__image-wrap">
            <img src={welcomeImage} alt="" className="greeting-modal__image" />
          </div>

          <div className="greeting-modal__content">
            <h1>{t('product.name')}</h1>

            <h2>{t('greeting.tagline')}</h2>

            <p>{t('greeting.description')}</p>

            <ul>
              <li>
                <img src={helloListIcon} alt="" />
                <span>{t('greeting.features.remoteControl')}</span>
              </li>
              <li>
                <img src={helloListIcon} alt="" />
                <span>{t('greeting.features.automaticProtection')}</span>
              </li>
              <li>
                <img src={helloListIcon} alt="" />
                <span>{t('greeting.features.predictiveAnalytics')}</span>
              </li>
              <li>
                <img src={helloListIcon} alt="" />
                <span>{t('greeting.features.processAutomation')}</span>
              </li>
            </ul>
          </div>
        </div>

        <footer className="greeting-modal__footer">
          <label className="greeting-modal__checkbox">
            <input
              type="checkbox"
              checked={doNotShowAgain}
              onChange={(event) => setDoNotShowAgain(event.target.checked)}
            />
            <span>{t('greeting.doNotShowAgain')}</span>
          </label>

          <button
            type="button"
            className="greeting-modal__start"
            onClick={handleClose}
          >
            {t('greeting.start')}
          </button>
        </footer>
      </section>
    </div>
  )
}
