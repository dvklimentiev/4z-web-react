import { useState } from 'react'
import backIcon from '../../../assets/global/back.svg'
import './greeting.css'
import helloListIcon from '../../../assets/greeting/list-marker.svg'
import welcomeImage from '../../../assets/greeting/welcome.svg'

export default function GreetingModal({ onClose }) {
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
            aria-label="Закрыть приветствие"
          >
            <img src={backIcon} alt="" />
          </button>

          <span>Приветствуем Вас!</span>
        </header>

        <div className="greeting-modal__body">
          <div className="greeting-modal__image-wrap">
            <img
              src={welcomeImage}
              alt=""
              className="greeting-modal__image"
            />
          </div>

          <div className="greeting-modal__content">
            <h1>4Z Диспетчер</h1>

            <h2>Умное управление энергетическими объектами</h2>

            <p>
              Программно-аппаратный комплекс с SCADA-системой для мониторинга,
              автоматизации и диспетчеризации — в едином пространстве.
            </p>

            <ul>
              <li>
                <img src={helloListIcon} alt="" />
                <span>Дистанционное управление и мониторинг</span>
              </li>
              <li>
                <img src={helloListIcon} alt="" />
                <span>Автоматическое переключение и защита</span>
              </li>
              <li>
                <img src={helloListIcon} alt="" />
                <span>Предиктивная аналитика и диагностика</span>
              </li>
              <li>
                <img src={helloListIcon} alt="" />
                <span>Автоматизация трудоемких процессов</span>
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
            <span>Больше не показывать</span>
          </label>

          <button
            type="button"
            className="greeting-modal__start"
            onClick={handleClose}
          >
            Начать
          </button>
        </footer>
      </section>
    </div>
  )
}
