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
import strokeBackIcon from '../../../../../assets/global/back.svg'
import { useTranslation } from '../../../../../shared/lib/localization'

const FORM_ERROR_KEYS = {
  equipmentLoad: 'feedback.errors.equipmentLoad',
  subjectRequired: 'feedback.errors.subjectRequired',
  messageRequired: 'feedback.errors.messageRequired',
  create: 'feedback.errors.create',
  request: 'feedback.errors.request',
}

export default function FeedbackCreateForm({
  user,
  unitId,
  onSuccess,
  onCancel,
}) {
  const { t } = useTranslation()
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

  const errorText = error
    ? error.message || t(FORM_ERROR_KEYS[error.code] || FORM_ERROR_KEYS.create)
    : ''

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
        {t('feedback.form.fields.equipment')}
        <span className="feedback-form__select-wrap">
          <select
            name="device"
            value={form.device}
            onChange={handleChange}
            disabled={isLoading}
          >
            <option value="">
              {isLoading
                ? t('feedback.form.equipment.loading')
                : t('feedback.form.equipment.unassigned')}
            </option>

            {equipments.map((equipment) => (
              <option key={equipment?.id} value={equipment?.id}>
                {equipment?.name ||
                  t('feedback.form.equipment.defaultName', {
                    id: equipment?.id,
                  })}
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
          <p className="feedback-form__hint">
            {t('feedback.form.equipment.empty')}
          </p>
        )}
      </label>

      <label>
        {t('feedback.form.fields.reason')}
        <span className="feedback-form__select-wrap">
          <select name="reason" value={form.reason} onChange={handleChange}>
            <option value="malfunction">
              {t('feedback.form.reasons.malfunction')}
            </option>

            <option value="maintenance">
              {t('feedback.form.reasons.maintenance')}
            </option>

            <option value="consultation">
              {t('feedback.form.reasons.consultation')}
            </option>

            <option value="other">{t('feedback.form.reasons.other')}</option>
          </select>
          <img
            className="feedback-form__select-arrow"
            src={strokeBackIcon}
            alt=""
          />
        </span>
      </label>

      <label>
        {t('feedback.form.fields.subject')}
        <input name="subject" value={form.subject} onChange={handleChange} />
      </label>

      <label>
        {t('feedback.form.fields.message')}
        <textarea name="message" value={form.message} onChange={handleChange} />
      </label>

      {errorText && (
        <p className="feedback-form__error" role="alert">
          {errorText}
        </p>
      )}

      <div className="feedback-form__actions">
        <button type="button" onClick={onCancel}>
          {t('common.actions.cancel')}
        </button>

        <button type="submit" disabled={isSending}>
          {isSending ? t('feedback.form.sending') : t('feedback.form.submit')}
        </button>
      </div>
    </form>
  )
}
