import { describe, expect, test } from 'vitest'
import FeedbackCreateFormManager from './components/create-form/model/FeedbackCreateFormManager'
import FeedbackCreateFormPresenter from './components/create-form/presenter/FeedbackCreateFormPresenter'
import FeedbackJSONDecoder from './model/coder/FeedbackJSONDecoder'
import FeedbackState from './model/data/FeedbackState'
import FeedbacksFilter from './model/filter'

describe('feedback create form', () => {
  test('загружает оборудование в manager', async () => {
    const manager = new FeedbackCreateFormManager()

    const remoteAPI = {
      fetchEquipments: async () => [
        { id: 1, name: 'Насос' },
        { id: 2, name: 'Датчик' },
      ],
      feedbackManager: {
        create: async () => ({ id: 10 }),
      },
    }

    const presenter = new FeedbackCreateFormPresenter({
      manager,
      remoteAPI,
      user: { id: 1 },
      unitId: 123,
      onSuccess: () => {},
    })

    await presenter.loadEquipments()

    console.log('equipments:', manager.getState().equipments)

    expect(manager.getState().equipments).toHaveLength(2)
    expect(manager.getState().equipments[0].name).toBe('Насос')
  })
})

describe('feedback model', () => {
  test('поддерживает статус PENDING_CUSTOMER', () => {
    expect(FeedbackState.PENDING_CUSTOMER).toBe('PENDING_CUSTOMER')
    expect(FeedbackState.from('PENDING_CUSTOMER')).toBe('PENDING_CUSTOMER')
  })

  test('декодирует причину обращения', () => {
    const feedback = FeedbackJSONDecoder.parse({
      reason: 'malfunction',
    })

    expect(feedback.reason).toBe('malfunction')
  })

  test('сохраняет номер страницы фильтра', () => {
    const filter = new FeedbacksFilter({
      page: 2,
    })

    expect(filter.page).toBe(2)
    expect(new FeedbacksFilter().page).toBe(0)
  })
})
