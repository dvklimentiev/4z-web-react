import { wsQuery } from '../../../shared/api/wsClient'
import Feedbacks from '../model/Feedbacks'
import FeedbacksFilter from '../model/filter'


export async function sendFeedback(data) {
  console.log('sendFeedback', data)

  const response = await wsQuery('feedbacks.create', data)

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось отправить сообщение',
    )
  }

  return response
}

export async function findFeedbacks(filter) {
  let bundle = this
  if (!(filter instanceof FeedbacksFilter))
   throw new Error('Illigal atribute type filter. ')
  
  const response = await wsQuery('feedbacks.find', filter)

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось загрузить',
    )
  }
  return response?.responseData?.map((o) => Feedbacks.from(o)) ?? null
}
