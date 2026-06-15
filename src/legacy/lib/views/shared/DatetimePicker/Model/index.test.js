import DatetimePickerModel from './index'

describe('DatetimePickerModel', () => {
  let model

  beforeEach(() => {
    model = new DatetimePickerModel(new Date('2025-01-01T12:00:00.000Z'))
  })

  test('should initialize with the correct date', () => {
    expect(model.getDate().toISOString()).toBe('2025-01-01T12:00:00.000Z')
  })

  test('should update the date correctly', () => {
    const newDate = new Date('2025-01-05T15:30:00.000Z')
    model.setDate(newDate)
    expect(model.getDate().toISOString()).toBe('2025-01-05T15:30:00.000Z')
  })
})
