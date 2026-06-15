import { wsQuery } from '../../../shared/api/wsClient'

export async function fetchLicenses(unitId) {
  const response = await wsQuery('licenses.get.unit', {
    id: Number(unitId),
  })

  if (
    response?.error?.code === 302 ||
    response?.error?.message?.includes('Empty result')
  ) {
    return []
  }

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось получить сведения о лицензии',
    )
  }

  return Array.isArray(response.responseData) ? response.responseData : []
}
