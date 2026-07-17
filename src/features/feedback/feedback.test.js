import { describe, expect, test } from 'vitest'
import FeedbackCreateFormManager from './components/create-form/model/FeedbackCreateFormManager'
import FeedbackCreateFormPresenter from './components/create-form/presenter/FeedbackCreateFormPresenter'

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
