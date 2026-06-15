import UIView from 'UIKit/View'
import './index.scss'

export default class DatetimePickerView extends UIView {
  constructor({ title }) {
    super()
    this.element = document.createElement('div')
    this.element.className = 'datetime-picker'
    this.timeContextMenu = true
    this.dateContextMenu = true

    const titleEl = document.createElement('span')
    titleEl.textContent = title

    const dateWrapper = document.createElement('div')
    dateWrapper.className = 'date-wrapper'

    this.dateInput = document.createElement('input')
    this.dateInput.type = 'date'
    this.dateInput.className = 'date-input'

    this.dateBtn = document.createElement('button')
    this.dateBtn.textContent = '📅'
    this.dateBtn.setAttribute('tabindex', '-1')
    this.dateBtn.tabindex = '-1'
    this.dateBtn.addEventListener('click', () => {
      this.dateInput.showPicker()
    })

    dateWrapper.appendChild(this.dateInput)
    dateWrapper.appendChild(this.dateBtn)

    const timeWrapper = document.createElement('div')
    timeWrapper.className = 'time-wrapper'

    this.timeInput = document.createElement('input')
    this.timeInput.type = 'time'
    this.timeInput.className = 'time-input'
    this.timeInput.setAttribute('step', 1)

    this.timeBtn = document.createElement('button')
    this.timeBtn.textContent = '🕒'
    this.timeBtn.setAttribute('tabindex', '-1')
    this.timeBtn.addEventListener('click', () => {
      this.timeInput.showPicker()
    })

    timeWrapper.appendChild(this.timeInput)
    timeWrapper.appendChild(this.timeBtn)

    this.element.appendChild(titleEl)
    this.element.appendChild(dateWrapper)
    this.element.appendChild(timeWrapper)
  }

  getDateInputValue() {
    return this.dateInput.value
  }

  getTimeInputValue() {
    return this.timeInput.value
  }

  setDateInputValue(value) {
    this.dateInput.value = value
  }

  setTimeInputValue(value) {
    this.timeInput.value = value
  }

  bindChangeDate(handler) {
    this.dateInput.addEventListener('blur', (event) => {
      handler(event)
      this.dateContextMenu = true
    })
    this.dateInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        this.dateInput.blur()
      }
    })
    this.dateInput.addEventListener('change', (event) => {
      if (this.dateContextMenu) {
        handler(event)
      }
    })
    this.dateInput.addEventListener('focus', () => {
      this.dateContextMenu = false
    })
  }

  bindChangeTime(handler) {
    this.timeInput.addEventListener('blur', (event) => {
      handler(event)
      this.timeContextMenu = true
    })
    this.timeInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        this.timeInput.blur()
      }
    })
    this.timeInput.addEventListener('change', (event) => {
      if (this.timeContextMenu) {
        handler(event)
      }
    })
    this.timeInput.addEventListener('focus', () => {
      this.timeContextMenu = false
    })
  }

  getElement() {
    return this.element
  }
}
