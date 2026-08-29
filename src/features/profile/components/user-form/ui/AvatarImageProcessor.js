function createAvatarError(code) {
  const error = new Error()

  error.code = code

  return error
}

export default class AvatarImageProcessor {
  constructor(size = 90) {
    const normalizedSize = Number(size)

    if (!Number.isInteger(normalizedSize) || normalizedSize <= 0) {
      throw new Error('Invalid avatar size.')
    }

    this.size = normalizedSize
  }

  process(file) {
    if (!file) {
      return Promise.reject(createAvatarError('avatarFileRequired'))
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onerror = () => {
        reject(createAvatarError('avatarRead'))
      }

      reader.onload = () => {
        if (typeof reader.result !== 'string') {
          reject(createAvatarError('avatarFormat'))

          return
        }

        const image = new Image()

        image.onerror = () => {
          reject(createAvatarError('avatarProcess'))
        }

        image.onload = () => {
          if (!image.width || !image.height) {
            reject(createAvatarError('avatarSize'))

            return
          }

          const canvas = document.createElement('canvas')

          const context = canvas.getContext('2d')

          if (!context) {
            reject(createAvatarError('avatarPrepare'))

            return
          }

          const sourceSize = Math.min(image.width, image.height)

          const sourceX = (image.width - sourceSize) / 2

          const sourceY = (image.height - sourceSize) / 2

          canvas.width = this.size
          canvas.height = this.size

          context.drawImage(
            image,
            sourceX,
            sourceY,
            sourceSize,
            sourceSize,
            0,
            0,
            this.size,
            this.size,
          )

          resolve(canvas.toDataURL())
        }

        image.src = reader.result
      }

      reader.readAsDataURL(file)
    })
  }
}
