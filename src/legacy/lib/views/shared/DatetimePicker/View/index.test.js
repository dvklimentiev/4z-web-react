import DatetimePickerView from './index'

describe('DatetimePickerView', () => {
  let view

  beforeEach(() => {
    view = new DatetimePickerView({ title: 'Test Picker' })
  })

  test('should initialize with the correct title', () => {
    const titleElement = view.getElement().querySelector('span')
    expect(titleElement.textContent).toBe('Test Picker')
  })

  test('should set and get date input value correctly', () => {
    view.setDateInputValue('2025-01-01')
    expect(view.getDateInputValue()).toBe('2025-01-01')
  })

  test('should set and get time input value correctly', () => {
    view.setTimeInputValue('12:30:00')
    expect(view.getTimeInputValue()).toBe('12:30:00')
  })

  test('should trigger change event handlers', () => {
    const mockHandler = jest.fn()
    view.bindChangeDate(mockHandler)

    // Simulate a change event
    const dateInput = view.getElement().querySelector('.date-input')
    dateInput.value = '2025-01-05'
    const event = new Event('change', { bubbles: true, cancelable: false })
    dateInput.dispatchEvent(event)

    expect(mockHandler).toHaveBeenCalled()
  })
})
