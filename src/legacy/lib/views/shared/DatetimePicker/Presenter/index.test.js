import DateTimePickerPresenter from './index'
import DatetimePickerModel from '../Model'
import DatetimePickerView from '../View'

jest.mock('@/helpers/utils', () => ({
  formatDate: jest.fn((date) => '2025-01-01 12:30:00'),
}))

describe('DateTimePickerPresenter', () => {
  let model, view, presenter

  beforeEach(() => {
    model = new DatetimePickerModel(new Date('2025-01-01T12:00:00'))
    view = new DatetimePickerView({ title: 'Test Picker' })
    presenter = new DateTimePickerPresenter(model, view)
  })

  test('should update the view when the date changes', () => {
    const mockDate = new Date('2025-01-05T15:30:00')
    model.setDate(mockDate)
    presenter.updateView()

    expect(view.getDateInputValue()).toBe('2025-01-01') // Mocked formatDate result
    expect(view.getTimeInputValue()).toBe('12:30:00')
  })

  test('should handle date and time input changes', () => {
    const mockHandler = jest.fn()
    view.bindChangeDate(mockHandler)
    view.bindChangeTime(mockHandler)

    // Simulate a change in the date input
    const dateInput = view.getElement().querySelector('.date-input')
    dateInput.value = '2025-01-05'
    const dateEvent = new Event('change')
    dateInput.dispatchEvent(dateEvent)

    // Simulate a change in the time input
    const timeInput = view.getElement().querySelector('.time-input')
    timeInput.value = '15:45'
    const timeEvent = new Event('change')
    timeInput.dispatchEvent(timeEvent)

    expect(mockHandler).toHaveBeenCalledTimes(2)
  })

  test('should validate and correct the date before updating the model', () => {
    const mockValidate = jest.fn(() => true)
    const mockCorrect = jest.fn(() => new Date('2025-01-01T12:30:00.000Z'))

    const customPresenter = new DateTimePickerPresenter(model, view, {
      validate: mockValidate,
      correct: mockCorrect,
    })

    // Simulate a change in the view
    view.setDateInputValue('2025-01-01')
    view.setTimeInputValue('12:30:00')

    customPresenter.onChangeDateTime()

    expect(mockValidate).toHaveBeenCalledWith(expect.any(Date))
    expect(mockCorrect).toHaveBeenCalledWith(expect.any(Date))
    expect(model.getDate().toISOString()).toBe('2025-01-01T12:30:00.000Z')
  })
})
