import Preferences from 'Lib/preferences'

export default class UITableEventsLogItem {
  constructor(data) {
    let _bound = this
    _bound.meta = data

    _bound.cells = []
    _bound.onselect = (e) => {
      /* ... */
    }

    _bound.element = UITable.row()
    _bound.element.classList.add('events-list--item')
    _bound.cells[0] = UITable.cell()
    _bound.cells[1] = UITable.cell()
    _bound.cells[2] = UITable.cell()
    _bound.cells[3] = UITable.cell()

    _bound.element.appendChild(_bound.cells[0])
    _bound.element.appendChild(_bound.cells[1])
    _bound.element.appendChild(_bound.cells[2])
    _bound.element.appendChild(_bound.cells[3])

    _bound.element.addEventListener('click', (e) => {
      if (typeof _bound.onselect == 'function') _bound.onselect(e)
    })
    if (data) this.configure(data)
  }
  configure(data) {
    let _bound = this

    _bound.cells[0].clear()
    _bound.cells[1].clear()
    _bound.cells[2].clear()
    _bound.cells[3].clear()

    let labelLevel = document.createElement('span')
    labelLevel.classList.add('gwf_events-item--level')
    let labelType = document.createElement('span')
    labelType.classList.add('gwf_events-item--type')
    let labelTime = document.createElement('span')
    labelTime.classList.add('gwf_events-item--time')
    let labelSource = document.createElement('span')
    labelSource.classList.add('gwf_events-item--source')

    let time = new Date(Date.parse(data.date))

    _bound.element.classList.add(data.level)
    labelLevel.innerHTML = data.level

    labelType.innerHTML = GRes.EventsLog.types[data.type]
      ? GRes.EventsLog.types[data.type].caption[Preferences.G_LOC]
      : data.type
    labelTime.innerHTML = GDate.formatFull(time)
    labelSource.innerHTML =
      data.source_type == 0
        ? GRes.EventsLog.source.device.caption[Preferences.G_LOC]
        : GRes.EventsLog.source.application.caption[Preferences.G_LOC]

    _bound.cells[0].val(data.date)
    _bound.cells[1].val(data.level)
    _bound.cells[2].val(data.type)
    _bound.cells[3].val(data.source_type)

    _bound.cells[0].append(labelTime)
    _bound.cells[1].append(labelLevel)
    _bound.cells[2].append(labelType)
    _bound.cells[3].append(labelSource)
  }
}
