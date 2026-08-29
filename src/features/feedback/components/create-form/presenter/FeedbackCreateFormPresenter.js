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
      this.manager.setError(error, 'equipmentLoad')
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
      this.manager.setError(null, 'subjectRequired')
      return
    }

    if (!form.message.trim()) {
      this.manager.setError(null, 'messageRequired')
      return
    }

    this.manager.setSending(true)

    try {
      const feedbackData = {
        unit: Number(this.unitId),
        user: this.user?.uId ?? this.user?.id ?? 999,
        reason: form.reason,
        subject: form.subject.trim(),
        message: form.message.trim(),
        date: new Date().toISOString(),
        level: 2,
        equipment: form.device ? Number(form.device) : null,
        sensor: null,
        state: 'OPEN',
      }

      const createdId =
        await this.remoteAPI.feedbackManager.create(feedbackData)

      console.log('[feedback.create]', {
        payload: { ...feedbackData },
        createdId,
      })

      const createdFeedback =
        await this.remoteAPI.feedbackManager.get(createdId)

      console.log('[feedback.get]', createdFeedback)

      this.onSuccess?.()
    } catch (error) {
      this.manager.setError(error, 'create')
    } finally {
      this.manager.setSending(false)
    }
  }
}
