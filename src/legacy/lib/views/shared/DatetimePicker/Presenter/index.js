import { formatDate } from '@/helpers/utils'

export default class DateTimePickerPresenter {
  constructor(model, view, callbacks) {
    this.model = model
    this.view = view
    this.correct = callbacks?.correct ?? ((date) => date)
    this.validate = callbacks?.validate ?? (() => true)

    this.view.bindChangeDate(this.onChangeDateTime.bind(this))
    this.view.bindChangeTime(this.onChangeDateTime.bind(this))

    this.updateView()
  }
  
  setMinMax(min, max) {
    this.view.dateInput.setAttribute('min', min.toMySQLFormat().split(' ')[0])
    this.view.dateInput.setAttribute('max', max.toMySQLFormat().split(' ')[0])
  }

  onChangeDateTime() {
    const date = this.view.getDateInputValue()
    const time = this.view.getTimeInputValue()
    const fullDate = this.correct(new Date(`${date}T${time}`))

    if (this.validate(fullDate)) {
      this.model.setDate(fullDate)
    }

    this.updateView()
  }

  updateView() {
    const date = this.model.getDate()

    if (date) {
      const fullDateString = formatDate(date)
      const dateString = fullDateString.split(' ')[0]
      const timeString = fullDateString.split(' ')[1].split('.')[0]
      this.view.setDateInputValue(dateString)
      this.view.setTimeInputValue(timeString)
    }
  }
}
