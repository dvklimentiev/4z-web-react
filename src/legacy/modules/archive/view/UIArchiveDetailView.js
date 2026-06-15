import Preferences from 'Lib/preferences/index.js'
import UIArchiveDetailViewerView from './ArchiveDetailViewerView'
import UIArchiveDetailViewTopMenu from './UIArchiveDetailViewTopMenu'
import UIView from 'UIKit/View'
import createDateTimePicker from 'UIKit/DatetimePicker'
import createSelect from 'UIKit/SelectViewMVP'
import { parseDate } from '@/helpers/utils'
import HistoryLevels from '@/core/ladger/HistoryLevels'

const MAX_DIAPASON = 1000 * 60 * 60 * 6
const MIN_VALUE = {
  [HistoryLevels.CURRENT]: 31 * 24 * 60 * 60 * 1000,
  [HistoryLevels.MEDIUM]: 365 * 24 * 60 * 60 * 1000,
  [HistoryLevels.LONG]: 3 * 365 * 24 * 60 * 60 * 1000,
}

export default class UIArchiveDetailView extends UIView {
  constructor({ onExport, onAcceptFilter, onNextPage, onPrevPage }) {
    super()
    this.onExport = onExport
    this.onAcceptFilter = onAcceptFilter
    this.onNextPage = onNextPage
    this.onPrevPage = onPrevPage
    this.prevPageBtn = document.createElement('button')
    this.UI_ObjectAreaTopMenu = new UIArchiveDetailViewTopMenu()
    this.schemeArea = new UIArchiveDetailViewerView()
    this.fromDateTimePicker = createDateTimePicker(
      {
        title: { ru: 'От:', en: 'From:' }[Preferences.G_LOC],
      },
      {
        correct: (date) => {
          if (
            this.toDateTimePicker.model.date.getTime() - date.getTime() >
              MAX_DIAPASON ||
            date.getTime() >= this.toDateTimePicker.model.date.getTime() + 1000
          ) {
            this.toDateTimePicker.model.setDate(
              new Date(date.getTime() + MAX_DIAPASON),
            )
            this.toDateTimePicker.updateView()
            return date
          }
          return date
        },
      },
    )
    this.toDateTimePicker = createDateTimePicker(
      {
        title: { ru: 'До:', en: 'To:' }[Preferences.G_LOC],
      },
      {
        correct: (date) => {
          if (
            date.getTime() - this.fromDateTimePicker.model.date.getTime() >
              MAX_DIAPASON ||
            date.getTime() <=
              this.fromDateTimePicker.model.date.getTime() + 1000
          ) {
            this.fromDateTimePicker.model.setDate(
              new Date(date.getTime() - MAX_DIAPASON),
            )
            this.fromDateTimePicker.updateView()
            return date
          }
          return date
        },
      },
    )
    this.selectLevel = createSelect(
      {
        selecedItem: -1,
        items: [
          { name: 'Current', value: HistoryLevels.CURRENT },
          { name: 'History', value: HistoryLevels.MEDIUM },
          { name: 'Long history', value: HistoryLevels.LONG },
        ],
        className: 'filter-bar__select',
      },
      {
        onChange: (value) => {
          const time = new Date().getTime()
          const min = time - MIN_VALUE[value]
          const max = time
          this.fromDateTimePicker.setMinMax(new Date(min), new Date(max))
          this.toDateTimePicker.setMinMax(new Date(min), new Date(max))
          if (
            this.fromDateTimePicker.model.date.getTime() < min ||
            this.toDateTimePicker.model.date.getTime() > max
          ) {
            this.fromDateTimePicker.model.setDate(new Date(max - MAX_DIAPASON))
            this.fromDateTimePicker.updateView()
            this.toDateTimePicker.model.setDate(new Date(max))
            this.toDateTimePicker.updateView()
          }
        },
      },
    )

    this.element = this.ElementFormBox(
      this.UI_ObjectAreaTopMenu,
      this.schemeArea,
      this.UI_DialogInput,
      this.UI_UserTyping,
    )

    this.setCurrentPage = (url, title) => {
      this.UI_ObjectAreaTopMenu.setCurrentPage(url, title)
    }
    this.setOnline = (state) => {
      this.UI_ObjectAreaTopMenu.setOnline(state)
    }
    this.setName = (name) => {
      this.UI_ObjectAreaTopMenu.setName(typeof name == 'string' ? name : '')
    }
    this.setData = (data) => {
      this.data = data
      this.setName(data.name)
      if (data.proxy) {
        const level =
          typeof data.proxy.level === 'number'
            ? data.proxy.level
            : HistoryLevels.value(data.proxy.level)
        this.selectLevel.model.setValue(level)
        this.selectLevel.updateView()
        const time = new Date().getTime()
        const min = time - MIN_VALUE[level]
        const max = time
        this.fromDateTimePicker.setMinMax(new Date(min), new Date(max))
        this.toDateTimePicker.setMinMax(new Date(min), new Date(max))
        this.fromDateTimePicker.model.setDate(parseDate(data.proxy.dateStart))
        this.fromDateTimePicker.updateView()
        this.toDateTimePicker.model.setDate(parseDate(data.proxy.dateFinish))
        this.toDateTimePicker.updateView()
      }
    }
    this.setTable = (data) => {
      this.schemeArea.data = data
    }
    this.enabled = () => {
      this.schemeArea.afterUnblocked()
    }
    this.disabled = () => {
      this.schemeArea.afterBlocked()
    }
  }

  setPage(page) {
    this.page = page
    if (page === 0) this.prevPageBtn.disabled = true
    else this.prevPageBtn.disabled = false
  }

  ElementFormBox(_menu, _tape, _edit, _typing) {
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('object-area-container')
    UI_Element_Bound.classList.add('object-area-container--h100')

    let dialogFeed = document.createElement('div')
    dialogFeed.classList.add('dialog-feed')
    dialogFeed.appendChild(_menu.element)

    const _wrap03 = document.createElement('div')
    _wrap03.style.display = 'flex'
    _wrap03.style.padding = '16px 16px'
    _wrap03.style.alignItems = 'center'

    const filterBar = document.createElement('div')
    filterBar.classList.add('filter-bar')
    filterBar.style.flexGrow = 1

    const reloadBtn = document.createElement('button')
    reloadBtn.classList.add('reload-btn')
    reloadBtn.addEventListener('click', (e) => {
      this.onAcceptFilter(
        this.fromDateTimePicker.model.date,
        this.toDateTimePicker.model.date,
        this.selectLevel.model.value,
      )
    })

    this.prevPageBtn.classList.add('page-btn')
    this.prevPageBtn.textContent = { ru: 'Назад', en: 'Back' }[
      Preferences.G_LOC
    ]
    this.prevPageBtn.addEventListener('click', this.onPrevPage)
    this.prevPageBtn.style.marginLeft = '8px'

    const nextButton = document.createElement('button')
    nextButton.classList.add('page-btn')
    nextButton.textContent = { ru: 'Далее', en: 'Next' }[Preferences.G_LOC]
    nextButton.addEventListener('click', this.onNextPage)
    nextButton.style.marginLeft = '8px'

    filterBar.appendChild(this.selectLevel.view.getElement())
    filterBar.appendChild(this.fromDateTimePicker.view.getElement())
    filterBar.appendChild(this.toDateTimePicker.view.getElement())
    filterBar.appendChild(reloadBtn)
    filterBar.appendChild(this.prevPageBtn)
    filterBar.appendChild(nextButton)

    const exportBtn = document.createElement('button')
    exportBtn.classList.add('export-btn')
    exportBtn.textContent = { ru: 'Экспорт', en: 'Export' }[Preferences.G_LOC]
    exportBtn.addEventListener('click', this.onExport)

    _wrap03.appendChild(filterBar)
    _wrap03.appendChild(exportBtn)

    let dialogTypeWrap = document.createElement('div')
    dialogTypeWrap.classList.add('dialog-feed--type-wrap')
    dialogTypeWrap.style.height = 'calc(100% - 105px)'
    dialogTypeWrap.appendChild(_tape.element)

    dialogFeed.appendChild(_wrap03)
    dialogFeed.appendChild(dialogTypeWrap)

    UI_Element_Bound.appendChild(dialogFeed)
    return UI_Element_Bound
  }
}
