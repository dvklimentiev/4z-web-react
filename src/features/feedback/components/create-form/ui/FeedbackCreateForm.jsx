import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import FeedbackRemoteAPI from '../../../model/remoteAPI'
import FeedbacksManager from '../../../model/manager'
import FeedbackCreateFormManager from '../model/FeedbackCreateFormManager'
import FeedbackCreateFormPresenter from '../presenter/FeedbackCreateFormPresenter'
import EquipmentsManager from '../../../../equipments/model/manager'
import EquipmentsRemoteAPI from '../../../../equipments/model/remoteAPI'
import EquipmentsFilter from '../../../../equipments/model/filter/EquipmentsFilter'
import './feedbackCreateForm.css'
import strokeBackIcon from '../../../../../assets/img/svg/stroke-back.svg'

export default function FeedbackCreateForm({
  user,
  unitId,
  onSuccess,
  onCancel,
}) {
  const manager = useMemo(() => new FeedbackCreateFormManager(), [])

  const equipmentsManager = useMemo(
    () => new EquipmentsManager(new EquipmentsRemoteAPI(ajwsx)),
    [],
  )

  const feedbackManager = useMemo(
    () => new FeedbacksManager(new FeedbackRemoteAPI(ajwsx)),
    [],
  )

  const remoteAPI = useMemo(
    () => ({
      fetchEquipments: (nextUnitId) =>
        equipmentsManager.find(
          new EquipmentsFilter({
            unit: Number(nextUnitId),
            page: 0,
          }),
        ),
      feedbackManager,
    }),
    [equipmentsManager, feedbackManager],
  )

  const presenter = useMemo(
    () =>
      new FeedbackCreateFormPresenter({
        manager,
        remoteAPI,
        user,
        unitId,
        onSuccess,
      }),
    [manager, remoteAPI, user, unitId, onSuccess],
  )

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  const { equipments, form, isLoading, isSending, error } = state

  useEffect(() => {
    presenter.loadEquipments()
  }, [presenter])

  function handleChange(event) {
    const { name, value } = event.target
    presenter.changeField(name, value)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await presenter.submit()
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <label>
        Оборудование
        <span className="feedback-form__select-wrap">
          <select
            name="device"
            value={form.device}
            onChange={handleChange}
            disabled={isLoading}
          >
            <option value="">
              {isLoading ? 'Загрузка...' : 'Без привязки к оборудованию'}
            </option>

            {equipments.map((equipment) => (
              <option key={equipment?.id} value={equipment?.id}>
                {equipment?.name || `Оборудование #${equipment?.id}`}
                {equipment?.modelName ? ` [${equipment.modelName}]` : ''}
              </option>
            ))}
          </select>

          <img
            className="feedback-form__select-arrow"
            src={strokeBackIcon}
            alt=""
          />
        </span>
        {!isLoading && equipments.length === 0 && (
          <p className="feedback-form__hint">Список оборудования пустой</p>
        )}
      </label>

      <label>
        Причина обращения
        <span className="feedback-form__select-wrap">
          <select name="reason" value={form.reason} onChange={handleChange}>
            <option value="malfunction">Неисправность оборудования</option>
            <option value="maintenance">Техническое обслуживание</option>
            <option value="consultation">Консультация</option>
            <option value="other">Иное</option>
          </select>
          <img
            className="feedback-form__select-arrow"
            src={strokeBackIcon}
            alt=""
          />
        </span>
      </label>

      <label>
        Тема
        <input name="subject" value={form.subject} onChange={handleChange} />
      </label>

      <label>
        Сообщение
        <textarea name="message" value={form.message} onChange={handleChange} />
      </label>

      {error && <p className="feedback-form__error">{error}</p>}

      <div className="feedback-form__actions">
        <button type="button" onClick={onCancel}>
          Отмена
        </button>

        <button type="submit" disabled={isSending}>
          {isSending ? 'Отправка...' : 'Отправить'}
        </button>
      </div>
    </form>
  )
}
