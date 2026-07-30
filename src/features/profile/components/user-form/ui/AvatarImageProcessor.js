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
      return Promise.reject(new Error('Файл изображения не выбран.'))
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onerror = () => {
        reject(new Error('Не удалось прочитать изображение.'))
      }

      reader.onload = () => {
        if (typeof reader.result !== 'string') {
          reject(new Error('Получен неверный формат изображения.'))

          return
        }

        const image = new Image()

        image.onerror = () => {
          reject(new Error('Не удалось обработать изображение.'))
        }

        image.onload = () => {
          if (!image.width || !image.height) {
            reject(new Error('Изображение имеет неверный размер.'))

            return
          }

          const canvas = document.createElement('canvas')

          const context = canvas.getContext('2d')

          if (!context) {
            reject(new Error('Не удалось подготовить изображение.'))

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
