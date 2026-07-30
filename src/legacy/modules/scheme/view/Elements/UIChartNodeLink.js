import UIButton from 'UIKit/Button'
import UIChartNode from './UIChartNode.js'
import InvoiceType from '../../model/InvoiceType.js'
import VInvoice from '../../model/VInvoice.js'
import VFrame from '../../model/VFrame.js'

export default class UIChartNodeLink extends UIChartNode {
  constructor(name) {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 120, 25)
    bundle.type = 'Link'
    bundle._parameters = Object.assign(bundle._parameters, {
      caption: {
        caption: { ru: 'Заголовок', en: 'Caption' },
        type: 'string',
        value: 'Link',
        export: true,
      },
      bgColor: {
        caption: { ru: 'Фон', en: 'Background' },
        type: 'string',
        value: '#f0f0f0',
        export: false,
      },
      textColor: {
        caption: { ru: 'Цвет', en: 'Color' },
        type: 'string',
        value: '#0985ff',
        export: false,
      },
      textSize: {
        caption: { ru: 'Шрифт', en: 'Font' },
        type: 'int',
        value: 13,
        min: 6,
        max: 32,
        export: false,
      },
      href: {
        caption: { ru: 'href', en: 'href' },
        type: 'string',
        value: '',
        export: false,
      }
    })
    // bundle._invocations = Object.assign(bundle._invocations, {
    //   press: { type: InvoiceType.PRESS },
    // })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const node = UIButton.create(name)

      node.addEventListener('click', (e) => {
        //   bundle.emit(
        //     'event',
        //     new VInvoice(bundle.target, InvoiceType.PRESS, null)
        //   )
      })
      el.append(node)
      return el
    }
  }
  configure() {
    super.configure()
    let bundle = this
    if (bundle.element) {
      let button = bundle.element.querySelector('button')
      if (button instanceof HTMLButtonElement) {
        button.innerHTML = bundle.getParameter('caption')
        let bgColor = bundle.getParameter('bgColor')
        let txtColor = bundle.getParameter('textColor')
        let txtSize = bundle.getParameter('textSize')
        //let href = bundle.getParameter('href')

        if (bgColor.isColor) button.style.backgroundColor = bgColor
        if (txtColor.isColor) button.style.color = txtColor
        if (txtSize) button.style.fontSize = txtSize + 'px'
      }
    }
  }
}
