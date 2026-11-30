export function getFileUrl(file) {
  try {
    const url = new URL(file.url)

    return ['http:', 'https:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

export async function copyFileLink(file) {
  const url = getFileUrl(file)

  if (!url || !navigator.clipboard?.writeText) {
    throw new Error('Не удалось скопировать ссылку')
  }

  await navigator.clipboard.writeText(url)
}

export async function downloadFile(file) {
  const url = getFileUrl(file)

  if (!url) {
    throw new Error('Недоступная ссылка на файл')
  }

  const response = await fetch(url, {
    credentials: 'omit',
  })

  if (!response.ok) {
    throw new Error(`Ошибка скачивания: HTTP ${response.status}`)
  }

  const blob = await response.blob()
  const objectUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = objectUrl
  link.download = file.name

  document.body.appendChild(link)

  try {
    link.click()
  } finally {
    link.remove()

    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl)
    }, 30000)
  }
}
