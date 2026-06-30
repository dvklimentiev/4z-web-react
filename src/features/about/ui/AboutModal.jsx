import { useEffect, useState } from 'react'
import Modal from '../../../shared/ui/modal/Modal'
import logo from '../../../assets/img/logo.png'
import { fetchLicenses } from '../api/aboutApi'
import './about.css'

const APP_VERSION = '4.7.0'
const APP_VERSION_NAME = 'Light Side'

export default function AboutModal({ unitId, onClose }) {
  const [licenses, setLicenses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchLicenses(unitId)
      .then((items) => {
        setLicenses(
          items.filter(
            (license) =>
              license.type === 'PROF' &&
              (Number(license.expires_day) > 0 || license.state !== 1),
          ),
        )
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setIsLoading(false))
  }, [unitId])

  return (
    <Modal isOpen title="О приложении" size="lg">
      <div className="about-modal">
        <header className="about-modal__header">
          <img src={logo} alt="4Z-Диспетчер" />

          <div>
            <h3>4Z-Диспетчер</h3>
            <p>
              Версия {APP_VERSION} {APP_VERSION_NAME}
            </p>
          </div>
        </header>

        <section className="about-modal__section">
          <h4>Сведения о подписке</h4>

          {isLoading && <p>Загрузка...</p>}
          {error && <p className="about-modal__error">{error}</p>}

          {!isLoading && !error && licenses.length === 0 && (
            <p>Активные профессиональные подписки отсутствуют</p>
          )}

          {licenses.map((license) => (
            <article className="about-modal__license" key={license.id}>
              <strong>{license.name || 'Профессиональная версия'}</strong>
              <span>Тип: {license.type}</span>
              {license.expires_date && (
                <span>
                  Действует до:{' '}
                  {new Date(license.expires_date).toLocaleDateString('ru-RU')}
                </span>
              )}
              {Number.isFinite(Number(license.expires_day)) && (
                <span>Осталось дней: {license.expires_day}</span>
              )}
            </article>
          ))}
        </section>

        <footer className="about-modal__footer">
          <a href="https://4zdisp.chelzeo.ru/" target="_blank" rel="noreferrer">
            Сайт продукта
          </a>
          <a href="https://www.chelzeo.ru/" target="_blank" rel="noreferrer">
            Сайт разработчика
          </a>

          <button type="button" onClick={onClose}>
            Закрыть
          </button>
        </footer>
      </div>
    </Modal>
  )
}
