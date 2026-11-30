export const FILE_UPLOAD_LIMITS = {
  image: 5 * 1024 * 1024,
  other: 50 * 1024 * 1024,
}

const fallbackTypes = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  bmp: 'image/bmp',
  tif: 'image/tiff',
  tiff: 'image/tiff',
  avif: 'image/avif',
  pdf: 'application/pdf',
  zip: 'application/zip',
}

function uploadError(code, extra = {}) {
  return Object.assign(new Error(), { code, ...extra })
}

export default class FileUploadJSONEncoder {
  static validate(file, { imagesOnly = false } = {}) {
    const extension = file.name.split('.').pop().toLowerCase()
    const type =
      file.type || fallbackTypes[extension] || 'application/octet-stream'

    const isImage = type.startsWith('image/')

    if (imagesOnly && !isImage) {
      throw uploadError('FILE_IMAGE_REQUIRED')
    }

    if (file.size === 0) {
      throw uploadError('FILE_EMPTY')
    }

    const limit = isImage ? FILE_UPLOAD_LIMITS.image : FILE_UPLOAD_LIMITS.other

    if (file.size > limit) {
      throw uploadError('FILE_TOO_LARGE', { limit })
    }

    return type
  }

  static async default(file, options = {}) {
    const type = FileUploadJSONEncoder.validate(file, options)

    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onerror = () => reject(uploadError('FILE_READ_FAILED'))
      reader.onabort = () => reject(uploadError('FILE_READ_FAILED'))

      reader.onload = () => {
        const result = reader.result

        if (typeof result !== 'string' || !result.includes(',')) {
          reject(uploadError('FILE_READ_FAILED'))
          return
        }

        resolve(result.slice(result.indexOf(',') + 1))
      }

      reader.readAsDataURL(file)
    })

    return {
      name: options.name ?? file.name,
      type,
      data,
    }
  }
}
