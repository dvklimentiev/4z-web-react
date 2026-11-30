import UIChartNode from './UIChartNode.js'
import VFrame from '../../model/VFrame.js'
import './image.scss'

import FilesApi from '../../../../../features/files/model/api/filesApi'
import { ajwsx } from 'Legacy/core/networkLayer/wss'

function getStorageCode(source) {
  try {
    const url = new URL(source)

    if (!['http:', 'https:'].includes(url.protocol)) return null
    if (!url.searchParams.get('token')) return null

    const match = url.pathname.match(
      /\/f\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.[a-z0-9]+$/i,
    )

    return match?.[1] ?? null
  } catch {
    return null
  }
}

export default class UIChartImage extends UIChartNode {
  constructor(frame) {
    super()
    let bundle = this

    bundle._frame =
      frame instanceof VFrame ? frame : new VFrame(null, null, 100, 30)
    bundle.type = 'Image'
    //bundle.childNodes = []
    bundle._parameters = Object.assign(bundle._parameters, {
      srcImage: {
        caption: { ru: 'Изображение', en: 'Image' },
        type: 'string',
        value: '',
        export: false,
      },
      bgColor: {
        caption: { ru: 'Фон', en: 'Background' },
        type: 'string',
        value: '#ffffff',
        export: false,
      },
      strColor: {
        caption: { ru: 'Граница', en: 'Stroke' },
        type: 'string',
        value: '#000000',
        export: false,
      },
      strWidth: {
        caption: { ru: 'Толщина', en: 'Width' },
        type: 'int',
        value: 2,
        export: false,
      },
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      let holder = el.getHolder()
      let image = document.createElement('img')
      image.classList.add('node--image')
      holder.appendChild(image)

      let savedSource = null
      let sourceVersion = 0
      let renewalAttempted = false

      function showSource(source) {
        if (source === savedSource) return

        sourceVersion += 1
        savedSource = source
        renewalAttempted = false

        if (source) {
          image.src = source
        } else {
          image.removeAttribute('src')
        }
      }

      image.addEventListener('error', async () => {
        if (!savedSource || renewalAttempted) return

        const code = getStorageCode(savedSource)
        if (!code) return

        renewalAttempted = true
        const version = sourceVersion

        try {
          const filesApi = new FilesApi(ajwsx)
          const freshUrl = await filesApi.getDownloadUrl(code)

          if (version === sourceVersion && freshUrl !== image.src) {
            image.src = freshUrl
          }
        } catch {
          // Следующее открытие схемы позволит повторить попытку.
        }
      })

      el.configure = function (options) {
        let bgColor = bundle.getParameter('bgColor')
        let strColor = bundle.getParameter('strColor')
        let strWidth = bundle.getParameter('strWidth')
        let srcImage = bundle.getParameter('srcImage')

        holder.style.backgroundColor = bgColor
        holder.style.borderColor = strColor
        holder.style.borderWidth = strWidth + 'px'
        holder.style.borderStyle = 'solid'

        showSource(srcImage)
      }
      return el
    }
  }
  configure() {
    super.configure()
    let bundle = this
    if (bundle.element) bundle.element.configure()
  }
}
