import { wsQuery } from '../../../shared/api/wsClient'

export async function sendFeedback(data) {
  const response = await wsQuery('user.feedback', data)

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось отправить сообщение',
    )
  }

  return response
}
