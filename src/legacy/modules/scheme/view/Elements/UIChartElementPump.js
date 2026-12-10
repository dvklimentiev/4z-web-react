import UIChartNode from './UIChartNode.js'
import VFrame from '../../model/VFrame.js'

export default class UIChartElementPump extends UIChartNode {
  constructor() {
    super()
    let bundle = this
    bundle._frame = new VFrame(null, null, 60, 60)
    bundle.type = 'Pump'
    bundle._parameters = Object.assign(bundle._parameters, {
      switch: {
        caption: { en: 'Switch', ru: 'Вкл.' },
        type: 'boolean',
        value: null,
        export: true,
      },
    })

    bundle.element = updateElement(bundle.element)

    function updateElement(el) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('width', '52') // Ширина (56 - 4)
      svg.setAttribute('height', '32') // Высота (38 - 6)
      svg.setAttribute('fill', 'none')
      svg.setAttribute('viewBox', '4 6 52 32') // Обрезаем пустые края!
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet') // Пропорции
      svg.setAttribute('version', '1.1')

      el.it = document.createElementNS('http://www.w3.org/2000/svg', 'use')
      el.it.setAttribute('x', '0')
      el.it.setAttribute('y', '0')

      svg.appendChild(el.it)

      el.append(svg)
      el.classList.add('element-holder')
      el.style.width = 52 + 'px' // Размер контейнера
      el.style.height = 32 + 'px'

      return el
    }

    bundle.switch(true)
  }

  switch(s) {
    let bundle = this
    if (s) {
      bundle.element.it.setAttribute('href', '#boiler-pump-on')
    } else {
      bundle.element.it.setAttribute('href', '#boiler-pump-off')
    }
  }

  configure() {
    super.configure()
    let bundle = this
    bundle.switch(bundle.getParameter('switch'))
  }
}
