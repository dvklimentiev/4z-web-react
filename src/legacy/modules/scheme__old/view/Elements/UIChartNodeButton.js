import UIButton from 'UIKit/Button'
import UIChartNode from './UIChartNode.js'
import InvoiceType from '../../model/InvoiceType.js'
import VInvoice from '../../model/VInvoice.js'
import VFrame from '../../model/VFrame.js'

export default class UIChartNodeButton extends UIChartNode {
  constructor(name) {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 90, 25)
    bundle.type = 'Button'
    bundle._parameters = Object.assign(bundle._parameters, {
      caption: {
        caption: { ru: 'Заголовок', en: 'Caption' },
        type: 'string',
        value: 'Button',
        export: true,
      },
      bgColor: {
        caption: { ru: 'Фон', en: 'Background' },
        type: 'string',
        value: '#0985ff',
        export: false,
      },
      textColor: {
        caption: { ru: 'Цвет', en: 'Color' },
        type: 'string',
        value: '#FFF',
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
      disabled: {
        caption: { ru: 'Запрещено', en: 'Disabled' },
        type: 'boolean',
        value: false,
        export: true,
      },
      inverse: {
        caption: { ru: 'Обратный', en: 'Inverse' },
        type: 'boolean',
        value: false,
        export: false,
      },
    })
    bundle._invocations = Object.assign(bundle._invocations, {
      press: { type: InvoiceType.PRESS },
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const node = UIButton.create(name)

      node.addEventListener('click', (e) => {
        let disabled = bundle.getParameter('disabled')
        let inverse = bundle.getParameter('inverse')
        if (!(disabled ^ inverse))
          bundle.emit(
            'event',
            new VInvoice(bundle.target, InvoiceType.PRESS, null)
          )
      })
      el.appendChild(node)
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
        let disabled = bundle.getParameter('disabled')
        let inverse = bundle.getParameter('inverse')

        if (bgColor.isColor) button.style.backgroundColor = bgColor
        if (txtColor.isColor) button.style.color = txtColor
        if (txtSize) button.style.fontSize = txtSize + 'px'
        
        if (disabled ^ inverse) button.classList.add('disabled')
        else button.classList.remove('disabled')
      }
    }
  }
}
