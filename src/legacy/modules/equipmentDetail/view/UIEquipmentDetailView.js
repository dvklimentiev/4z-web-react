import GRes from 'GRes'
import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import UITopHeaderView from 'UIKit/TopHeaderView'
import { GDate } from '@/helpers/ui'
import UIButton from 'UIKit/Button'
import UITabBar from 'UIKit/TabBar/UITabBar.js'
import UITabBarButton from 'UIKit/TabBar/UITabBarButton.js'
import Preferences from 'Lib/preferences'

import UIEventsFilterForm from 'UI/event/EventsFilterForm'
import UIEquipmentOverviewTable from 'UI/equipment/EquipmentOverviewTable'
import UITableParametersView from 'UIKit/TableParameters/UITableParametersView.js'
import UITableEventsLogView from 'UI/event/TableEventsLog/UITableEventsLogVIew.js'
import UITableOwnersListView from 'UI/user/OwnersList'
import UITableCertificatesListView from 'UI/certificate/TableCertificates/UITableCertificatesListView.js'

export default class UIEquipmentDetailView extends UIUserFormView {
  constructor(data) {
    super()
    let _bound = this
    let header = new UITopHeaderView()

    _bound.header.addSubView(header)

    _bound.container = document.createElement('div')
    _bound.container.classList.add('gwf_form-body-container')

    let controlSection = document.createElement('div')
    controlSection.classList.add('gwf_form-device--control-section')
    let statusPanel = document.createElement('div')
    statusPanel.classList.add('gwf_form-device--status-pane')
    let commandPanel = document.createElement('div')
    commandPanel.classList.add('gwf_form-device--command-pane')

    let tabBarPane = document.createElement('div')
    tabBarPane.classList.add('gwf_form--tab-pane')

    _bound.tabBar = new UITabBar(5)
    let button1 = new UITabBarButton(GRes.Equipment.detail.tabs.overview[Preferences.G_LOC])
    let button2 = new UITabBarButton(GRes.Equipment.detail.tabs.options[Preferences.G_LOC])
    let button3 = new UITabBarButton(GRes.Equipment.detail.tabs.certificates[Preferences.G_LOC])
    let button4 = new UITabBarButton(GRes.Equipment.detail.tabs.events[Preferences.G_LOC])
    let button5 = new UITabBarButton(GRes.Equipment.detail.tabs.owner[Preferences.G_LOC])

    _bound.tabBar.getItem(0).addSubView(button1)
    _bound.tabBar.getItem(1).addSubView(button2)
    _bound.tabBar.getItem(2).addSubView(button3)
    _bound.tabBar.getItem(3).addSubView(button4)
    _bound.tabBar.getItem(4).addSubView(button5)

    let usersControlPane = document.createElement('div')
    usersControlPane.classList.add('gwf_schedules-control-pane')
    _bound.btnUserAdd = UIButton.Ok({ caption: GRes.Button.Add[Preferences.G_LOC] })
    _bound.btnUserAdd.classList.add('__light')

    usersControlPane.appendChild(_bound.btnUserAdd)

    let eventsControlPane = document.createElement('div')
    eventsControlPane.classList.add('gwf_schedules-control-pane')

    _bound.frmEventsFilter = new UIEventsFilterForm()
    eventsControlPane.appendChild(_bound.frmEventsFilter.element)

    let seansesControlPane = document.createElement('div')
    seansesControlPane.classList.add('gwf_schedules-control-pane')

    let tabFrame = document.createElement('div')
    tabFrame.classList.add('gwf_form--tab-frame')

    let tabOptions = document.createElement('div')
    tabOptions.classList.add('gwf_form--tab-item')
    tabOptions.classList.add('__options')
    tabOptions.classList.add('__visible')

    let tabSeanses = document.createElement('div')
    tabSeanses.classList.add('gwf_form--tab-item')
    tabSeanses.classList.add('__events')
    tabSeanses.classList.add('__visible')

    let tabEvents = document.createElement('div')
    tabEvents.classList.add('gwf_form--tab-item')
    tabEvents.classList.add('__events')
    tabEvents.classList.add('__visible')

    let tabOwners = document.createElement('div')
    tabOwners.classList.add('gwf_form--tab-item')
    tabOwners.classList.add('__owners')
    tabOwners.classList.add('__visible')

    let tabGeneral = document.createElement('div')
    tabGeneral.classList.add('gwf_form--tab-item')
    tabGeneral.classList.add('__general')
    tabGeneral.classList.add('__visible')

    _bound.overview = new UIEquipmentOverviewTable()
    _bound.options = new UITableParametersView(GRes.Equipment.options)
    _bound.events = new UITableEventsLogView()
    _bound.owners = new UITableOwnersListView()
    _bound.certificates = new UITableCertificatesListView(GRes.Certificates.list)

    _bound.options.isEditable = true

    ///////////////////////////// Пробная загрузка

    tabGeneral.addSubView(_bound.overview)
    tabOptions.addSubView(_bound.options)

    tabSeanses.appendChild(seansesControlPane)
    tabSeanses.addSubView(_bound.certificates)

    tabEvents.appendChild(eventsControlPane)
    tabEvents.addSubView(_bound.events)

    tabOwners.appendChild(usersControlPane)
    tabOwners.addSubView(_bound.owners)

    _bound.tabBar.on('select', (e) => {
      tabFrame.clear()
      switch (e.index) {
        case 1:
          tabFrame.appendChild(tabOptions)
          break
        case 2:
          tabFrame.appendChild(tabSeanses)
          _bound.certificates.beginRefresh()
          _bound.emit('command.certificates.get', null)
          break
        case 3:
          tabFrame.appendChild(tabEvents)
          _bound.events.beginRefresh()
          _bound.emit('command.events.get', null)
          break
        case 4:
          tabFrame.appendChild(tabOwners)
          _bound.owners.beginRefresh()
          _bound.emit('command.users.get', null)
          break
        case 0:
        default:
          tabFrame.appendChild(tabGeneral)
          break
      }
    })

    _bound.frmEventsFilter.on('submit', (event) => {
      //_bound._filterData.data = event
      _bound.emit('command.events.get', event)
    })

    _bound.certificates.on('select', (e) => {
      _bound.emit('command.certificates.select', e)
    })

    _bound.tabBar.select(0)

    tabBarPane.addSubView(_bound.tabBar)
    tabBarPane.appendChild(tabFrame)

    _bound.container.appendChild(tabBarPane)

    _bound.body.appendChild(_bound.container)
    _bound.footer.appendChild(commandPanel)

    _bound.events.on('select', (_data) => {
      _bound.emit('command.events.select', _data)
    })
    _bound.options.on('select', (_data) => {
      if (_data && _data.type == 'link') _bound.emit('command.link.select', _data)
      else if (_data && _data.type == 'copy') _bound.emit('command.link.copy', _data)
      //if (_data && _data.type == "link") _bound.emit("command.location.select", _data)
    })
    _bound.options.on('select', (_data) => {
      _bound.emit('command.options.select', _data)
    })
    _bound.owners.on('remove', (_data) => {
      _bound.emit('command.users.remove', _data)
    })
    _bound.btnUserAdd.addEventListener('click', (e) => {
      _bound.emit('command.users.add', null)
    })
    header.on('popto', (e) => {
      _bound.emit('command.popto', null)
    })
    _bound.overview.on('parameters.select', (_data) => {
      _bound.emit('command.parameters.select', _data)
    })
    _bound.setCaption = (val) => {
      header.caption = val
    }
    _bound.setIndicators = (tag, val) => {
      header.publish(tag, val, typeof arguments[2] == 'number' ? arguments[2] : null)
    }

    _bound.body.classList.add('_h100-40')
    if (data instanceof Object) _bound.configure(data)
  }
  update(data) {
    let _bound = this
    let _deviceState = data.state
    _bound.configureState(_deviceState)
    _bound.configureOptions({
      name: data.name,
      unit: data.unit,
      units_name: data.units_name,
      description: data.description,
      location: data.location,
    })
  }
  get scheme() {
    let _bound = this
    return _bound.overview.scheme
  }
  set scheme(val) {
    let _bound = this
    _bound.overview.scheme = val
  }
  get parameters() {
    let _bound = this
    return _bound.overview.parameters
  }
  set parameters(val) {
    let _bound = this
    _bound.overview.parameters = val
  }

  configureEvents(events) {
    let _bound = this
    _bound.events.data = events
    _bound.events.endRefresh()
  }
  configureOwners(data) {
    let _bound = this
    _bound.owners.data = data
    _bound.owners.endRefresh()
  }
  configureCertificates(data) {
    let _bound = this
    if (data !== null) _bound.certificates.data = [data]
    _bound.certificates.endRefresh()
  }
  configureState(_data) {
    let _bound = this
    _bound.setIndicators('network', _data.isConnected)
  }
  configureOptions(data) {
    let _bound = this
    _bound.setCaption(data.name)
    _bound.options.data = {
      unit: data.unit,
      units_name: data.units_name,
      name: data.name,
      description: data.description,
      location: data.location,
    }
  }
  configure(data) {
    let _bound = this
    _bound.index = data.id
    //_bound.configureState()

    _bound.setCaption(data.name)
    _bound.options.data = {
      model_name: data.model_name,
      docs: data.docs,
      uid: data.uid,
      date_made: data.date_made ? GDate.format(new Date(Date.parse(data.date_made))) : '-',
      kind: GRes.Models.detail.kind.values[data.kind]
        ? GRes.Models.detail.kind.values[data.kind].name[Preferences.G_LOC]
        : '-', //Тип модли
      is_portable: GRes.Units.bool[!!data.is_portable] ? GRes.Units.bool[!!data.is_portable][Preferences.G_LOC] : '-', //Устройстово переносное
      name: data.name,
      unit: data.unit,
      units_name: data.units_name,
      description: data.description,
      location: data.location,
    }
  }
}
