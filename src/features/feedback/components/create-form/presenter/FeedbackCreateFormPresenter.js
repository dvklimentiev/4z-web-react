import Feedback from '../../../model/data/Feedback'
import FeedbackEquipment from '../../../model/data/FeedbackEquipment'
import FeedbackUnit from '../../../model/data/FeedbackUnit'
import FeedbackUser from '../../../model/data/FeedbackUser'

export default class FeedbackCreateFormPresenter {
  constructor({ manager, remoteAPI, user, unitId, onSuccess }) {
    this.manager = manager
    this.remoteAPI = remoteAPI
    this.user = user
    this.unitId = unitId
    this.onSuccess = onSuccess
  }

  async loadEquipments() {
    this.manager.reset()
    this.manager.setLoading(true)

    try {
      const equipments = await this.remoteAPI.fetchEquipments(this.unitId)
      this.manager.setEquipments(equipments)
    } catch (error) {
      this.manager.setError(error.message)
    } finally {
      this.manager.setLoading(false)
    }
  }

  changeField(name, value) {
    this.manager.updateFormField(name, value)
  }

  async submit() {
    const { form } = this.manager.getState()

    this.manager.clearError()

    if (!form.subject.trim()) {
      this.manager.setError('Введите тему обращения')
      return
    }

    if (!form.message.trim()) {
      this.manager.setError('Введите текст обращения')
      return
    }

    this.manager.setSending(true)

    try {
      const feedback = new Feedback()

      const unit = new FeedbackUnit()
      unit.id = Number(this.unitId)

      const user = new FeedbackUser()
      user.id = this.user?.id ?? this.user?.uId ?? 999

      feedback.unit = unit
      feedback.user = user
      feedback.reason = form.reason
      feedback.subject = form.subject.trim()
      feedback.message = form.message.trim()
      feedback.date = new Date().toISOString()
      feedback.level = 2
      feedback.sensor = null
      feedback.state = 'OPEN'

      if (form.device) {
        const equipment = new FeedbackEquipment()
        equipment.id = Number(form.device)
        feedback.equipment = equipment
      } else {
        feedback.equipment = null
      }

      await this.remoteAPI.feedbackManager.create(feedback)

      this.onSuccess?.()
    } catch (error) {
      this.manager.setError(error.message)
    } finally {
      this.manager.setSending(false)
    }
  }
}
