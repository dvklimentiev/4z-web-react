import createDateTimePicker from './index'

jest.mock('@/helpers/utils', () => ({
  formatDate: jest.fn((date) => '2025-01-05 15:45:00'),
}))

describe('createDateTimePicker', () => {
  test('should create a functional DateTimePicker component', () => {
    const datetimepicker = createDateTimePicker({ title: 'Test picker' })

    const container = datetimepicker.view.getElement()

    const dateInput = container.querySelector('.date-input')
    const timeInput = container.querySelector('.time-input')

    dateInput.value = '2025-01-05'
    dateInput.dispatchEvent(new Event('change', { bubbles: true, cancelable: false }))

    timeInput.value = '15:45:00'
    timeInput.dispatchEvent(new Event('change', { bubbles: true, cancelable: false }))

    expect(dateInput.value).toBe('2025-01-05')
    expect(timeInput.value).toBe('15:45:00')
  })
})
