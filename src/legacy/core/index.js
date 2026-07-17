import GRes from 'GRes'

import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import UISplash from 'Modules/splash/view/UISplash.js'
import UIMainView from 'Modules/main/view'
import UIElementsSVGLibraly from 'Modules/scheme/view/ElementsSVGLibraly'
import CurrentUser from './auth/CurrentUser.js'
import Clipboard from 'Lib/clipboard'
import { Unit } from './application/index.js'
import Application from './application/index.js'
import { wssConnection, ajwsx } from '@/core/networkLayer/wss/index.js'
import PersistentWebSocketDelegate from '@/core/networkLayer/wss/PersistentWebSocketDelegate.js'
import Settings from './setting'
import ITreeViewDelegate from 'UIKit/TreeView/ITreeViewDelegate.js'
import { AccountItem } from './auth/Accounts.js'
import Accounts from './auth/Accounts.js'
import UIUserAuthForm from '../modules/auth/view/UIUserAuthForm.js'
import License from './lic/License.js'
import UIGreetingFormView from 'Modules/greeting/view'
import Affiliate from './affiliate'
import SchemesManager from './scheme/SchemesManager.js'
import SchemesFilter from './scheme/SchemesFilter.js'
import SchemesDataSourse from './scheme/SchemesDataSourse.js'
import DatasetsManager from './dataset/DatasetsManager.js'
import DatasetJSONEncoder from './dataset/DatasetJSONEncoder.js'
import DatasetJSONDecoder from './dataset/DatasetJSONDecoder.js'
import DatasetsFilter from './dataset/DatasetsFilter.js'
import DatasetsDataSource from './dataset/DatasetsDataSource.js'
import DatasetProxy from './dataset-proxy/DatasetProxy'
import HistoryLevels from './ladger/HistoryLevels.js'
import AggregateTypes from './ladger/AggregateTypes.js'
import LadgerManager from './ladger/LadgerManager.js'
import LadgerFilter from './ladger/LadgerFilter.js'
import UITreeSectionCell from 'UIKit/TreeView/UITreeSectionCell.js'
import UITreeItemCell from 'UIKit/TreeView/UITreeItemCell.js'
import UIUnLicenseView from 'Modules/unlicense/view'
import ITreeItemState from 'UIKit/TreeView/ITreeItemState.js'
import Scheme from './scheme/Scheme.js'
import Dataset from './dataset/Dataset.js'
import SchemaProxy from './scheme-proxy/SchemaProxy.js'
import SchemaProxyIncomingItem from './scheme-proxy/SchemaProxyIncomingItem'
import SchemaProxyOutgoingItem from './scheme-proxy/SchemaProxyOutgoingItem'
import VStorage from './vStorage/VStorage.js'
import { GDate } from '@/helpers/ui'
import { downloadJSON } from '@/helpers/utils/index.js'
import UIActiveIndicator from 'UIKit/ActiveIndicator/UIActiveIndicator.js'
import Equipment from './equipments/Equipment.js'
import IEquipmentsFilter from './equipments/IEquipmentsFilter.js'
import EquipmentsManager from './equipments/EquipmentsManager.js'
import EquipmentsDataSourse from './equipments/EquipmentsDataSourse.js'
import UIEquipmentDetailView from 'Modules/equipmentDetail/view/UIEquipmentDetailView.js'
import UIChartModelExportView from '@/modules/jsonExport/view/UIChartModelExportView.js'
import UISensorDetailAreaView from '@/modules/sensorDetail/view/UISensorDetailAreaView.js'
import UIGridView from 'UIKit/GridView/UIGridView.js'
import IEventLogFilter from 'Core/event/IEventLogFilter.js'
import UIChartWorkArea from 'Modules/scheme/view/UIChartWorkArea.js'
import { GChartRes } from 'Modules/scheme/model/res'
import UITabView from 'UIKit/TabView'
import UIUserDetailView from 'Modules/userDetail/view/UIUserDetailView.js'
import UIApplicationSettingView from 'Modules/applicationSetting/view'
import UIParametersPicker from 'Modules/parametersPicker/view/UIParametersPicker.js'
import UIGChartDataProxyConfiguratorView from 'Modules/schemeProxy/view/UIGChartDataProxyConfiguratorView.js'
import UIToast from 'UIKit/Toast'
import SensorsManager from 'Core/sensor/SensorsManager.js'

import FeedbacksManager from 'Modules/feedbacks/manager'
import FeedbacksFilter from 'Modules/feedbacks/filter'
import Feedbacks from 'Modules/feedbacks/model/Feedbacks'

import UIWindowManager from 'UIKit/PopupWindow/UIWindowManager.js'
import UIAlertController from 'UIKit/AlertController'
import UISchemeCreateProfileForm from 'UI/scheme/manager/UISchemeCreateProfileForm.js'
import UISchemeProfileForm from 'UI/scheme/manager/UISchemeProfileForm.js'

import Preferences from 'Lib/preferences/index.js'
import ArchiveManager from './archive/ArchiveManager.js'
import UIParametersProxyView from '../modules/archiveProxy/view/UIParametersProxyView.js'

const SCREEN_ABOUT_INDEX = -1
const SCREEN_OBJECTS_INDEX = 0
const SCREEN_VISITORS_INDEX = 1
const SCREEN_ARCHIVE_INDEX = 2
const SCREEN_USERS_INDEX = 3
const SCREEN_LICENSE_INDEX = 4

const clipboard = new Clipboard()

const schemesManager = new SchemesManager(ajwsx)
const datasetsManager = new DatasetsManager(ajwsx)
const equipmentsManager = new EquipmentsManager(ajwsx)
const ladgerManager = new LadgerManager(ajwsx)
const sensorsManager = new SensorsManager(ajwsx)
const feedbacksManager = new FeedbacksManager(ajwsx)

export const windowManager = new UIWindowManager(document.body)

const DeviceParameterTypes = {
  1: { name: 'Напряжение', unit: 'В' },
  2: { name: 'Ток', unit: 'A' },
  6: { name: 'Температура', unit: 'C' },
}
const DeviceParameters = {
  1: { type: 6, name: 't1' },
  2: { type: 6, name: 't2' },
  3: { type: 6, name: 't3' },
  4: { type: 6, name: 't4' },
  5: { type: 6, name: 't5' },
  6: { type: 6, name: 't6' },
  7: { type: 6, name: 't7' },
  8: { type: 6, name: 't8' },
  9: { type: 6, name: 't9' },
  10: { type: 2, name: 'Ia' },
  11: { type: 2, name: 'Ib' },
  12: { type: 2, name: 'Ic' },
  13: { type: 1, name: 'Va' },
  14: { type: 1, name: 'Vb' },
  15: { type: 1, name: 'Vc' },
  16: { type: 3, name: 'Pw' },
  17: { type: 4, name: 'RPw' },
  18: { type: 5, name: 'ZPw' },
  19: { type: 7, name: 'QFSt' },
  20: { type: 7, name: 'ZNOn' },
  21: { type: 7, name: 'ZNOff' },
  22: { type: 7, name: 'QFDef' },
  23: { type: 7, name: 'VNDef' },
  24: { type: 7, name: 'ZNDef' },
  25: { type: 7, name: 'QFDef2' },
  26: { type: 7, name: 'VNDef2' },
  27: { type: 7, name: 'ZNDef2' },
  28: { type: 8, name: 'CrtS' },
}

///
//PROXY:
let parametersProxy = {
  10: { name: 'MeasuringTile_1', parameter: 'value', value: null },
  11: { name: 'MeasuringTile_2', parameter: 'value', value: null },
  12: { name: 'MeasuringTile_3', parameter: 'value', value: null },
  13: { name: 'MeasuringTile_4', parameter: 'value', value: null },
  14: { name: 'MeasuringTile_5', parameter: 'value', value: null },
  15: { name: 'MeasuringTile_6', parameter: 'value', value: null },
  16: { name: 'RealtimeChart_13', parameter: 'value', value: null },
}
///

const DeviceControls = {
  QF: {
    name: 'Вакуумный выключатель',
    commands: ['QFOn', 'QFOff'],
    parameters: [19],
  },
  VN: {
    name: 'Выкатная тележка',
    commands: ['VNOn', 'VNOff'],
    parameters: [19],
  },
  ZN: {
    name: 'Заземляющий нож',
    commands: ['ZNOn', 'ZNOff'],
    parameters: [19],
  },
}

class UDevice {
  constructor() {
    this.currentValues = {}
  }
  set data(attr) {
    this.currentValues = attr
  }
}

var DS = null

var currentDevice = new UDevice()

// class GPersistentWebSocketDelegate2 extends PersistentWebSocketDelegate {
// 	onMessage(handleMessage) {

// 	}
// 	onOpen(handleOpened) {

// 	}
// }

console.log('DDDDDD')

export default function startApplication(params) {
  const GApplication = new Application(ajwsx)
  let modalDialogLink = null
  let signInModuleForm = null
  let tmrUpdateWorkDesk
  let isLaunch = false
  let GAppSetting
  let lockAutoLogout = false
  let isNeedCheckPaymentOfOrder = false
  let UI_Main

  const GSetting = new Settings(ajwsx)
  GAppSetting = GSetting.getLocal()

  window.G_LOC = GAppSetting.language ? GAppSetting.language : 'ru'
  Preferences.G_LOC = window.G_LOC

  const Events = new EventEmitter()
  const iStateStorage = new VStorage('interface-state')

  UI_Main = new UIMainView({
    datasetsManager,
    ladgerManager,
    equipmentsManager,
  })
  const splash = new UISplash()
  document.body.append(splash.element)

  class GPersistentWebSocketDelegate extends PersistentWebSocketDelegate {
    onMessage(event) {
      switch (event.type) {
        case 'response':
        case 'pushupdate':
        case 'peersubscribe':
        case 'peerclose':
        case 'visitorclose':
        case 'seen':
        case 'visitorupdate':
        case 'userconnect':
        case 'userclose':
        case 'authanother':
        case 'transfer':
        case 'send':
        case 'node.onEvent':
        case 'visitor_type':
          Events.emit(event.type, event)
          break
        default:
          console.error('unknown event:', event)
          break
      }
    }
    onOpen(e) {
      if (isLaunch) {
        GApplication.restoreInstanceState()
          .then((data) => {
            handleRestoreInctanceState(data)
          })
          .catch(() => {
            launchApplication.apply(document.body, null)
          })

        UI_Head.networkIndicate(false)
      } else {
        isLaunch = true
        splash.hide()
        initUIApplication.apply(document.body, [params])
      }
    }
    onClose(e) {
      setTimeout(() => {
        UI_Head.networkIndicate(true)
      }, 500)
    }
    onError(e) {
      console.error(e)
    }
  }

  wssConnection.setDelegate(new GPersistentWebSocketDelegate())
  if (wssConnection.delegate && wssConnection.isAvailable)
    wssConnection.delegate.onOpen()
  else if (wssConnection.delegate && wssConnection.isClosed)
    wssConnection.delegate.onClose()

  const {
    schemeArea,
    equipmentsBox,
    objsList,
    dataSets,
    archive,
    UI_ArchiveTopMenu,
    UI_ObjectAreaTopMenu,
    objsBox,
    UI_VisitorBox,
    UIUsersActivityView,
    UI_Head,
    dashBoard,
    UINavigationDrawer,
  } = UI_Main

  UI_Main.on('focus', _handleChangeFocus.bind(Events))
  UI_Main.on('orders', _handleOrdersManagement.bind(Events))

  UI_Main.on('hotkey.arrowUp', _handleHotKeyDialogNext.bind(GApplication))
  UI_Main.on('hotkey.arrowDown', _handleHotKeyDialogNext.bind(GApplication))
  UI_Main.on('hotkey.escape', _handleObjectMenuPopTo)

  UI_Head.on('close', _handleAppClose.bind(UI_Head))
  UI_Head.on('select', _handleSelectTopMenu.bind(UI_Head))
  dashBoard.on('test', _handleOpenTestPage.bind(this))
  dashBoard.on('command', _handleStartBoxCommand.bind(this))
  objsList.on('reset', _handleObjectListReset.bind(this))
  // archive.slaveArea.on('datasource', _handleProxyArchive.bind(this))

  schemeArea.on('event', (e) => {
    console.log('#schemeArea', e)
    let node = e.target
    if (node) {
      let scheme = GApplication.getCurrentScheme()
      if (!scheme) return
      let proxy = new SchemaProxy(scheme.proxy)
      let nodeProxy = proxy.get(node.name)
      if (nodeProxy instanceof Object) {
        let map = nodeProxy.outgoing.filter((a) => a.type == e.type)
        if (map.length) {
          let event = {
            sensorid: 1,
            parameterid: map[0].parameterId,
            value: map[0].value,
            timeout: 1,
          }
          console.log('event command = ', event)
          ladgerManager.send(event, (e) => {
            console.log('Event send s', e)
          })
        } else {
          console.log('Event target is not chart node')
        }
      } else {
        //console.log('Node proxy is null')
        UIToast.show(
          'Команда не назначена',
          UIToast.SHORT,
          UIToast.POSITION_BOTTOM,
        )
      }
    } else {
      console.error('Event target is not chart node')
    }
  })

  UI_ObjectAreaTopMenu.on('select', _handleSelectTopDialogMenu.bind(this))
  UI_ObjectAreaTopMenu.on('pageopen', _handlePageOpen.bind(this))
  UI_ObjectAreaTopMenu.on('popto', _handleObjectMenuPopTo.bind(this))

  UI_ArchiveTopMenu.on('popto', () => {
    dataSets.unactivateCells()
    archive.hide()
  })

  UIUsersActivityView.on('create', _handleCreateUser.bind(UIUsersActivityView))
  UIUsersActivityView.on('select', _handleSelectUser.bind(UIUsersActivityView))
  UIUsersActivityView.on(
    'command',
    _handleCommandUser.bind(UIUsersActivityView),
  )

  //UI_VisitorBox.on("subscribe"			, 	_handleSubscribeVisitor.bind(UI_VisitorBox))
  //UI_VisitorBox.on("select"				, 	_handleSelectVisitor.bind(UI_VisitorBox))
  //UI_VisitorBox.on("command"				, 	_handleCommandVisitor.bind(UI_VisitorBox))

  //UI_SettingBox.on("select"				, 	_handleSelectSettingForm.bind(UI_SettingBox))
  UINavigationDrawer.on('select', _handleSelectNavigationDrawer.bind(this))

  objsBox.UI_ObjectRightPanel.on('update', handleUpdateProfileCurrentScheme)

  Events.on('node.onEvent', _handleNodeOnEvent.bind(Events))
  Events.on('time', _handleUptime.bind(Events))
  Events.on('response', _handleAJWSXRecponce.bind(Events))

  Events.on('changedialogsnum', _handleChangeDialogsNum.bind(Events))
  Events.on('peersubscribe', _handlePeerSubscribe.bind(Events))
  Events.on('peerclose', _handlePeerClose.bind(Events))
  Events.on('userconnect', _handleUserConnect.bind(Events))
  Events.on('userclose', _handleUserClose.bind(Events))
  Events.on('authanother', _handleAuthAnother.bind(Events))
  Events.on('usersubscribe', _handleUserSubcribe.bind(Events))
  Events.on('changeusernum', _handleChangeUsersNum.bind(Events))
  Events.on('currentuserchange', _handleChangeCurrentAccount.bind(Events))
  Events.on('license.upgrade.check', checkForLicenseUpgrade.bind(Events))
  Events.on('affiliate.check', checkAffiliate.bind(Events))

  class UI_EquipmentListDelegate extends ITreeViewDelegate {
    constructor() {
      super()
      this.dataSourse = null
    }
    numberOfNodes() {
      return this.dataSourse.count
    }
    cellForRowAt(position) {
      let item = this.dataSourse.getRowAt(position)
      if (item) {
        let netStateTag = ITreeItemState.STATE_READY //item.netState ? ( item.owned ?  : ITreeItemState.STATE_EXPECT ) : ITreeItemState.STATE_DISABLE
        let countTag = 0 //typeof item.meta.__seeCount === 'number' ? item.meta.__seeCount : 0

        if (
          this.dataSourse.getChildrens(item.id).length ||
          item.parent == null
        ) {
          var cell = new UITreeSectionCell(
            {
              id: item.id,
              parent: item.parent,
              name: item.name,
              description: item.description,
              state: netStateTag,
              count: countTag,
              avatar: GRes.Equipment.item.icon,
            },
            GRes.Schemes.listItem.popupmenu.items,
          )
        } else {
          var cell = new UITreeItemCell(
            {
              id: item.id,
              parent: item.parent,
              name: item.name,
              description: item.description,
              state: netStateTag,
              count: countTag,
              avatar: GRes.Sensor.item.icon,
            },
            GRes.Schemes.listItem.popupmenu.items,
          )
          cell.setLabel(ITreeItemState.STATE_READY, 8)
        }

        cell.on('command', function (e) {
          switch (e.index) {
            case 1:
              //СОЗДАТЬ НОВУЮ СХЕМУ
              handleCreateScheme.apply(cell, [item.id])
              break
            case 2:
              //Редактиовать схему
              handleEditModelCurrentScheme.apply(cell)
              break
            case 3:
              //Редактировать профиль
              handleEditProfileCurrentScheme.apply(cell)
              break
            case 4:
              //Удалить узел и дочерние элементы
              handleRemoveScheme.apply(cell, [item.id])
              break
          }
        })
        return cell
      } else {
        return null
      }
    }
    toggleNodeAt(bound, position) {
      // iStateStorage.save(bound.openedNodes())
    }
    selectNodeAt(bound, path) {
      bound.activateCellAt(path)
      //let dialog = GApplication.dialogs.getRowAt(position)

      if (true) {
        let userId = GApplication.getCurrentUserId()
      }
      let row = path.split('.')
      if (row instanceof Array && row.length) {
        let eId = parseInt(row[0]) != NaN ? parseInt(row[0]) : null
        let sId = parseInt(row[1]) != NaN ? parseInt(row[1]) : null
        if (sId) handleSensorsItemSelect.apply(equipmentsBox, [sId])
        else if (eId) handleEquipmentsItemSelect.apply(equipmentsBox, [path])
        else equipmentsBox.empty()
      }

      return null
    }
    filterNodesAt(bound, arr) {
      /////////////////////////////////////////
      let text = arr[0] || null
      //GApplication.dialogs.search = text
      bound.reloadData(() => {
        //if (GApplication.getCurrentScheme())
        //objsList.activateCellAt(GApplication.dialogs.getPositionAt(GApplication.getCurrentDialog().id))
      })
    }
  }

  class UI_SchemesListDelegate extends ITreeViewDelegate {
    constructor() {
      super()
      this.dataSourse = DS
    }
    numberOfNodes() {
      return this.dataSourse ? this.dataSourse.count : 0
    }
    cellForRowAt(position) {
      let item = this.dataSourse.getRowAt(position)
      if (item) {
        //ITreeItemState.owned = ITreeItemState.participantsContain(GApplication.getCurrentUserId())
        let netStateTag = ITreeItemState.STATE_READY //item.netState ? ( item.owned ?  : ITreeItemState.STATE_EXPECT ) : ITreeItemState.STATE_DISABLE
        let countTag = 0 //typeof item.meta.__seeCount === 'number' ? item.meta.__seeCount : 0

        if (this.dataSourse.getChildrens(item.id).length) {
          var cell = new UITreeSectionCell(
            {
              id: item.id,
              parent: item.parent,
              name: item.name,
              description: item.description,
              state: netStateTag,
              count: countTag,
              avatar: GRes.Schemes.listSection.icon,
            },
            GRes.Schemes.listItem.popupmenu.items,
          )
        } else {
          var cell = new UITreeItemCell(
            {
              id: item.id,
              parent: item.parent,
              name: item.name,
              description: item.description,
              state: netStateTag,
              count: countTag,
              avatar: GRes.Schemes.listItem.icon,
            },
            GRes.Schemes.listItem.popupmenu.items,
          )
          cell.setLabel(ITreeItemState.STATE_READY, 8)
        }

        cell.on('command', function (e) {
          switch (e.index) {
            case 1:
              //СОЗДАТЬ НОВУЮ СХЕМУ
              handleCreateScheme.apply(cell, [item.id])
              break
            case 2:
              //Редактиовать схему
              handleEditModelCurrentScheme.apply(cell)
              break
            case 3:
              //Редактировать профиль
              handleEditProfileCurrentScheme.apply(cell)
              break
            case 4:
              //Удалить узел и дочерние элементы
              handleRemoveScheme.apply(cell, [item.id])
              break
          }
        })
        //view.insertNode(cell, position)
        //if (!item.parent) view.insertNode(cell, null)
        //else view.insertNode(cell, null)

        //let parent = GApplication.Dialogs[ITreeItemState.parentId]
        //if (parent.element && typeof parent.element.addItem == "function") parent.element.addItem(cell)
        //item.element = cell

        return cell
      } else {
        return null
      }
    }
    toggleNodeAt(bound) {
      iStateStorage.save(bound.openedNodes())
    }
    selectNodeAt(bound, id) {
      bound.activateCellAt(id)

      //let dialog = GApplication.dialogs.getRowAt(position)

      if (true) {
        let userId = GApplication.getCurrentUserId()
        schemeArea.loading(true)
        GApplication.clearCurrentScheme()
        schemesManager.get(id, (res) => {
          if (!res) {
            schemeArea.loading(false)
            return
          }

          if (res.error) {
            schemeArea.loading(false)
            console.error(res.error)
          } else {
            let scheme = new Scheme(res.responseData)
            GApplication.setCurrentScheme(scheme)
            objsBox.setData(Object.assign(scheme.profile, scheme.meta))
            schemeArea.load(scheme.model)
            schemeArea.loading(false)
          }
        })

        //objsBox.rightPanel.onchange = _data => {
        //dialog.visitor.update(_data)
        //}

        //if (GApplication.isVersionProf() && dialog.context) {
        //	Events.emit("contextupdate", dialog.context)
        //}

        objsBox.show()
      }

      return null
    }
    filterNodesAt(bound, arr) {
      let text = arr[0] || null
      GApplication.dialogs.search = text
      bound.reloadData(() => {
        if (GApplication.getCurrentScheme())
          objsList.activateCellAt(
            GApplication.dialogs.getPositionAt(
              GApplication.getCurrentDialog().id,
            ),
          )
      })
    }
  }

  objsList.setDelegate(new UI_SchemesListDelegate())
  equipmentsBox.list.setDelegate(new UI_EquipmentListDelegate())

  function _handleHotKeyDialogNext(e) {
    if (UI_Main.getScreen() !== SCREEN_OBJECTS_INDEX) return

    let currentDialog = this.getCurrentDialog()
    if (!(currentDialog instanceof Dialog)) return

    let dialogsIds = this.dialogs.indecies
    if (!dialogsIds.length) return

    let currentIndex = dialogsIds.findIndex((it) => {
      return currentDialog.id == it
    })

    if (++currentIndex < dialogsIds.length) openDialog(dialogsIds[currentIndex])
  }
  function _handleUptime(e) {
    if (GApplication.Visitors instanceof Object)
      Object.keys(GApplication.Visitors).forEach((vId) =>
        GApplication.Visitors[vId].uptime(),
      )
  }
  function _handleSelectNavigationDrawer(e) {
    switch (e.tag) {
      case 'about':
        _handleSettingAbout.apply(this, [e])
        break
      case 'application':
        _handleSettingAppLocal.apply(this, [e])
        break
      case 'logout':
        _handleAppClose.apply(UI_Head)
        break
      case 'userprofile':
        _handleEditCurrentUser.apply(this, [e])
        break
      //case "affiliate":
      //_handleAffiliate.apply(this)
      //break
      case 'feedback':
        _handleFeedBack.apply(this)
        break
      default:
        break
    }
  }
  function handleSelectProVersion() {
    checkCurrentLicense().then((lic) => {
      if (lic) {
        let license = new License(lic)
        GApplication.setCurrentLicense(license)
        UI_Main.hideDialogLicenseUpgrade()
        UI_Main.removeUpgradeMenuItem()
        new UIAlertController(
          GRes.Upgrade.captions.upgrade[Preferences.G_LOC],
          GRes.Upgrade.messages.success[Preferences.G_LOC],
          0,
        )
      } else {
        checkUnpaidOrders().then((order) => {
          if (order) handlePaymentLicenseOrder({ data: order })
          else handleCreateNewOrder()
        })
      }
    })
  }
  function _handleSelectTopMenu(e) {
    let type = e.name
    switch (type) {
      case 'affiliate':
        _handleAffiliate.apply(this)
        UI_Main.previousScreen()
        return
      case 'upgrade':
        //let licence = GApplication.getCurrentLicense()
        handleSelectProVersion()
        UI_Main.previousScreen()
        return
      case 'schemes':
        if (!GApplication.isVersionProf()) {
          _handleLicenseFeaturesLimit(
            GRes.License.features.visitormonitoring.intro[Preferences.G_LOC],
          )
          UI_Main.previousScreen()
          return
        }
        handleReloadSchemesTree()
        UI_Main.screen(e.index)
        return
      case 'equipments':
        console.log('EQUIPMENTS!!')
        handleReloadEquipmentTree()
        UI_Main.screen(e.index)
        break
      case 'analytics':
        archive.setUser(GApplication.getCurrentUser())
        archive.init()
        UI_Main.screen(e.index)
        return
      case 'chats':
      case 'users':
      default:
        UI_Main.screen(e.index)
        return
    }
  }
  function handleSensorsItemSelect(id) {
    let box = this
    let area = new UISensorDetailAreaView()

    sensorsManager.get(id, (res) => {
      area.configure(res.responseData)
    })
    area.on('command.popto', () => {
      box.list.unactivateCells()
      box.empty()
      //GApplication.setCurrentScheme(null)
    })
    area.on('command.events.get', function (event) {
      let filter = new IEventLogFilter()
      filter.data = event
      filter.id = id

      sensorsManager.getEventsLog(filter, (res) => {
        area.configureEvents(res)
      })
    })
    area.on('command.parameters.get', function (e) {
      sensorsManager.getParameters(id, (res) => {
        area.configureParmeters(res.responseData)
      })
    })
    area.on('command.events.select', (data) => {
      let area = new UI_EventLogDetailView()
      area.configure(data)
      windowManager.build(`Event: #${data.id} ${data.type}`, _form.element, {
        mode: 'FULL',
      })
    })
    area.on('command.link.select', (data) => {
      //_handleOpenDocsDevice.apply(_device,[_data])
    })
    area.on('command.link.copy', (data) => {
      //_handleCopyClipboard(_data.value)
    })
    area.on('command.options.select', (data) => {
      //_handleOpenOptionsSensor.apply(_form, [sensor])
    })
    box.show(area)
  }
  function handleEquipmentParametersPick(e) {
    let target = e.target
    let win = windowManager.build(`Parameters Picker`, null, {
      mode: 'FULL',
      width: '800px',
    })
    let picker = new UIParametersPicker()

    picker.on('reload', (e) => {
      let filter = new IEquipmentsFilter({ unit: 1 })
      picker.configDetail(null)

      equipmentsManager.find(filter, (res) => {
        console.log('equipmentsManager.find', filter, res)
        if (res.error) {
          console.error(res.error)
        } else {
          picker.configSidebar(res.responseData)
        }
      })
    })
    picker.on('equipments.select', (e) => {
      e.target.loader(true)
      equipmentsManager.getParameters(e.id, (res) => {
        e.target.loader(false)
        if (res.error) {
          console.error(res.error)
          picker.configDetail(null)
        } else {
          picker.configDetail(res.responseData)
        }
      })
    })
    picker.on('parameters.select', (e) => {
      target.value = e.parameterId
      win.close()
    })

    win.setContent(picker.element)
    picker.reload()
  }
  function handleEquipmentsItemSelect(id) {
    let box = this
    let area = new UIEquipmentDetailView()
    let item = null
    equipmentsManager.get(id, (res) => {
      if (res.error) {
        console.error(res)
      } else if (res.responseData) {
        item = new Equipment(res.responseData)

        area.configure(item.data)
        area.setIndicators('network', UIActiveIndicator.STATE_ENABLE)

        if (item.schema)
          schemesManager.get(item.schema, (res) => {
            if (!res) return
            if (res.error) {
              console.error(res.error)
            } else {
              let scheme = new Scheme(res.responseData)
              area.scheme = scheme
            }
          })
        equipmentsManager.getParameters(item.id, (res) => {
          if (res.error) {
            console.error(res.error)
          } else {
            let rows = res.responseData
            area.parameters = rows
          }
        })
      }
    })
    area.on('command.popto', () => {
      box.list.unactivateCells()
      box.empty()
      //GApplication.setCurrentScheme(null)
    })
    area.on('command.events.get', function (event) {
      if (!(item instanceof Equipment)) return
      let filter = new IEventLogFilter()
      filter.data = event
      filter.id = item.id
      schemesManager.getEventsLog(filter, (res) => {
        area.configureEvents(res)
      })
    })
    area.on('command.events.select', (data) => {
      let form = new UI_EventLogDetailView()
      form.configure(data)
      windowManager.build(`Event: #${data.id} ${data.type}`, form.element, {
        mode: 'FULL',
        width: '600px',
      })
    })
    area.on('command.parameters.select', (data) => {
      let win = windowManager.build(
        `Parameter: #${data.parameterId} ${data.parameter}`,
        null,
        {
          mode: 'FULL',
          width: '600px',
        },
      )
      let grid = new UIGridView(null)
      grid.on('cell.pick', handleEquipmentParametersPick)
      grid.on('cell.change', (e) => {
        console.log('cell.change', e)
      })
      grid.on('cell.select', (e) => {
        console.log('cell.select', e)
      })
      grid.on('row.select', (e) => {
        console.log('row.select', e)
      })
      console.log('UIGridView', grid.data)
      //grid.clear()
      setTimeout(() => {
        grid.remove(3)
      }, 1000)
      //setTimeout(()=> { grid.clear() }, 2000)
      //setTimeout(()=> { grid.removeAll() }, 2000)

      win.setContent(grid.element)
    })
    area.on('command.link.select', (_data) => {
      //_handleOpenDocsDevice.apply(_device,[_data])
    })
    area.on('command.location.select', (_data) => {
      //_handleLocationView(_data.value)
    })
    area.on('command.link.copy', (_data) => {
      //_handleCopyClipboard(_data.value)
    })
    area.on('command.options.select', (data) => {
      //_handleOpenOptionsDevice.apply(_form, [_device])
    })
    area.on('command.paired.get', (data) => {
      //_handlePairedSensorGet.apply(_form, [_device])
    })
    area.on('command.certificates.get', () => {
      if (!(item instanceof Equipment)) return
      handleSertificatesGet.apply(area, [item])
    })
    area.on('command.certificates.select', (data) => {
      handleOpenCetificate.apply(area, [item, data])
    })
    area.on('command.paired.add', (data) => {
      //_handlePairedSensorAdd.apply(_form, [_device])
    })
    area.on('command.users.get', function (e) {
      //_handlePermissionsGet.apply(_form, [_device])
    })
    area.on('command.users.add', () => {
      //_handlePermissionsAdd.apply(_form, [_device])
    })
    area.on('command.users.remove', (data) => {
      //_handlePermissionsRemove.apply(_form, [_device, data])
    })
    box.show(area)
  }
  function handleSertificatesGet(item) {
    let parentForm = this
    equipmentsManager.getPublickKeySertificate(item.uid, (res) => {
      if (!res.error) parentForm.configureCertificates(res.responseData)
      else parentForm.configureCertificates(null)
    })
  }
  function handleOpenCetificate(item, data) {
    let parentForm = this
    let form = new UI_CertificateDetailView()
    form.configure(data)

    windowManager.build(
      `${GRes.Certificates.caption[Preferences.G_LOC]} : #${data.id}`,
      form.element,
      {
        mode: 'FULL',
        width: '800px',
      },
    )
  }
  function _handleAuthAnother(e) {
    if (!lockAutoLogout) {
      GApplication.logout(function (res) {
        let localAccounts = new Accounts()
        localAccounts.update({ login: res.login, isLogin: false })
        stopApplication()
        startApplication()
      })
    }
  }
  function _handleNodeOnEvent(e) {
    let data = e.data

    let scheme = GApplication.getCurrentScheme()
    if (!scheme) return

    let proxy = new SchemaProxy(scheme.proxy)
    let map = proxy.map

    if (data instanceof Array) {
      let _data = []
      data.forEach((it) => {
        let _rows = map[it.__data.id]
        if (_rows)
          _rows.forEach((_row) => {
            _row.value = it.__data.value
            _data.push(_row)
          })
      })

      schemeArea.publish(_data)
    }
  }
  function _handleUserSubcribe(e) {
    let _visitor = GApplication.getVisitor(e.vId)

    //Дальнейшие действия имеют смысл только для уже имеющегося посетителя
    if (_visitor instanceof Visitor) {
      /* 
			 К диалогу посетителя были подключены пользователи,
			 идентификаторы которых хранятся в _visitor.users. 
			 Собитие UserSubcribe в списке атрибутов хранит новый массив идентификаторов 
			 участников диалога. 
			 Сравнение этих двух массивов позволяет определить какие посетители подключились к диалогу,
			 а какие наоборот, вышли из него. Для этого используется метод _arr1.diff(_arr2), который возвращает
			 разность между _arr1 и _arr2.  	
			 
			 Например [1,2,3].diff([1,2]) вернет [3]
			*/

      let newArrUsers =
        e.attr.users instanceof Array
          ? e.attr.users.map((_user) => _user.uId)
          : []
      let oldArrUsers =
        _visitor.users instanceof Array
          ? _visitor.users.map((_user) => _user.uId)
          : []
      //Массив, который содержит пользователей присоединившихся к диалогу
      let _diffJoin = newArrUsers.diff(oldArrUsers)
      //Массив, который содержить пользователей покинувших диалог
      let _diffLeft = oldArrUsers.diff(newArrUsers)

      //Разбираем массив присоединившихся:
      //Если массив не пуст, и не содержит текущего пользователя, значит
      //Диалог принят другим пользователем(оператором)
      //В этом случае вызывается метод _handleAnotherUserJoinDialog
      //Приэтом появляется уведомление (согласно настроек).

      if (
        _diffJoin.length &&
        !~_diffJoin.indexOf(GApplication.getCurrentUserId())
      ) {
        if (GAppSetting.noticeaccept) {
          let _user = GApplication.getUser(_diffJoin[0])
          if (_user) {
            let _ownusername = _user.name + (_user.job ? ', ' + _user.job : '')
            UIToast.showShortBottom(
              _ownusername +
                ' ' +
                GRes.Dialog.accept[Preferences.G_LOC] +
                ' ' +
                _visitor.meta.name,
            )
            if (GAppSetting.noticesound) GUISounds.play(1)
          }
        }
        _handleAnotherUserJoinDialog({
          vId: _visitor.vId,
          linkid: _visitor.vId,
        })
      }
      // Если же среди новых участников текущий пользователь
      // Необходимо вызвать метод  _handleCurrentUserJoinDialog
      else if (
        _diffJoin.length &&
        ~_diffJoin.indexOf(GApplication.getCurrentUserId())
      ) {
        _handleCurrentUserJoinDialog({
          vId: _visitor.vId,
          linkid: _visitor.vId,
        })
      }

      //Теперь рассматриваем протвиположную ситуацию совершенно
      //Текущий пользователь покинул диалог в другом сеансе
      //Вызывается метод _handleCurrentUserLeftDialog
      if (
        _diffLeft.length &&
        ~_diffLeft.indexOf(GApplication.getCurrentUserId())
      ) {
        _handleCurrentUserLeftDialog({
          vId: _visitor.vId,
          linkid: _visitor.vId,
        })
      }
    }
  }
  function _handleUserConnect(event) {
    let _data = event.data ? event.data : {}
    let _cuser = GApplication.getUser(_data.uId)
    if (_cuser) {
      _cuser.setState(_data.state)
      this.emit('changeusernum', _data)
    }
  }
  function _handleUserClose(event) {
    let _data = event.data ? event.data : {}
    let _luser = GApplication.getUser(_data.uId)

    for (let key in GApplication.Visitors) {
      let _visitor = GApplication.Visitors[key]
      if (_visitor) _visitor.leave(_data.uId)
      this.emit('changevisitornum', _data)
    }

    if (_luser) {
      _luser.setState(_data.state)
      this.emit('changeusernum', _data)
    }
  }
  function _handleAJWSXRecponce(e) {
    ajwsx.emit('response', e)
  }
  function _handleObjectMenuPopTo() {
    handleObjectPopTo()
  }
  function handleObjectPopTo() {
    objsList.unactivateCells()
    objsBox.hide()
    GApplication.setCurrentScheme(null)
  }
  function _handleObjectListReset() {
    GApplication.setCurrentScheme(null)
  }
  function openDialog(vId) {
    //Переделать в Open Scheme
    //if (UI_Main.getScreen() !== SCREEN_OBJECTS_INDEX) UI_Main.screen(SCREEN_OBJECTS_INDEX)
    //let position = GApplication.dialogs.getPositionAt(vId)
    //objsList.delegate.selectNodeAt(objsList, position)
  }
  ///Тоже переделать!!!
  function _handleInboxMessageNotice(e) {
    if (!e.self() && !e.isSystem() && !UI_Main.__onfocus) {
      let data = e.meta instanceof Object ? e.meta : null
      if (!data) return

      let nTime = data.time ? new Date(data.time) : new Date()
      let nName = ''

      if (typeof data.atName == 'string' && data.atName.length) {
        nName = data.atName
      } else {
        let visitor = GApplication.getVisitor(data.vId)
        nName = visitor.name
      }

      let nBody = data.text + '\r\n' + GDate.getTime(nTime)

      if (GAppSetting.notice) {
        let _sendNotice = new GNotice(nName, nBody, 'G_' + data.id)
        _sendNotice.onclick = () => openDialog(data.vId)
        _sendNotice.onerror = (event) => console.error(event)
      }
      if (GAppSetting.noticesound) GUISounds.play(1)
    } else if (!e.self() && !e.isSystem()) {
      if (GAppSetting.messagesound) GUISounds.play(0)
    }
  }

  function _handlePeerSubscribe(event) {
    // let _data = event.data
    // 	_data.users = _data.users.map(_id=>GApplication.getUser(_id))
    // GApplication.setVisitor(_data, {
    // 	oncreate: function(visitor){
    // 		visitor.element = UI_VisitorBox.addRow(visitor.meta, visitor.tabs)
    // 	},
    // 	onreload: function(visitor){
    // 		let _dialog = GApplication.getDialog(visitor.meta.vId)
    // 		let _netState = Boolean(Object.keys(visitor.tabs).length)
    // 		if (_dialog) {
    // 			_dialog.setNetState({state: _netState, closetag: null, closed: null, linkid: visitor.meta.linkid})
    // 			UI_DialogTape.afterSubscribe()
    // 			if(GApplication.isCurrentDialog(_dialog)){
    // 				let _currPage = _netState ? visitor.tabs[Object.keys(visitor.tabs)[Object.keys(visitor.tabs).length-1]] : {}
    // 				UI_ObjectAreaTopMenu.setCurrentPage(_currPage.meta.url ? _currPage.meta.url : "", _currPage.meta.title ? _currPage.meta.title : '-')
    // 				UI_ObjectAreaTopMenu.setOnline(_netState)
    // 				UI_ObjectAreaTopMenu.setName(visitor.name)
    // 			}
    // 		}
    // 	 }
    // })
    // Events.emit('changevisitornum', event)
  }
  function _handlePeerClose(event) {
    // GApplication.goneVisitor(event.data, function(visitor, close){
    // 	if (close){
    // 		visitor.setElementOffline()
    // 		Events.emit('changevisitornum', event)
    // 	}
    // })
  }

  function _handleChangeDialogsNum(e) {
    GApplication.nuUIAlertControllers(function (_num) {
      if (_num)
        UI_Main.setTitle(
          '(' + _num + ') ' + GRes.message.inbox[Preferences.G_LOC],
          true,
        )
      else UI_Main.setTitle(GRes.App.name, false)
      UI_Head.badge(0, _num)
      //ipcRenderer.send("grv-dialogs-num", _num)
    })
  }
  function _handleAppClose(e) {
    UI_Main.currentModalDialog = new UIAlertController(
      GRes.Modal.exit.caption[Preferences.G_LOC],
      GRes.Modal.exit.body[Preferences.G_LOC],
      2,
      function (res) {
        if (res) {
          GApplication.logout((res) => {
            wssConnection.buildConnection()

            let localAccounts = new Accounts()
            localAccounts.update({ login: res.login, isLogin: false })

            stopApplication()
            startApplication()
          })
        }
      },
    )
  }
  function _handleCreateUser(e) {
    if (!GApplication.isCurrentAdmin()) return
    let win = windowManager.build(
      GRes.Operator.create[Preferences.G_LOC],
      null,
      { mode: 'FULL', width: '800px' },
    )
    let formUserAdd = new UI_UserFormAdd()
    formUserAdd.onupdate = function (res) {
      User.create(res.data, function (d) {
        if (!d) {
          win.close()
          return
        }
        if (d.state) {
          res.data = Object.assign(res.data, { uId: d.insertId, links: 0 })
          GApplication.setUser(res.data, (_user) => {
            _user.element = UIUsersActivityView.addRow(_user.meta)
          })
          win.close()
        } else {
          formUserAdd.afterUpdate(d)
        }
      })
    }
    formUserAdd.oncancel = function (e) {
      win.close()
    }

    win.setContent(formUserAdd)
  }
  function _handleRemoveUser(uId) {
    let _cUser = GApplication.getCurrentUserId()
    if (_cUser !== uId) {
      let _User_Bound = GApplication.getUser(uId)
      let _dCaption =
        GRes.Operator.remove[Preferences.G_LOC] +
        ' [' +
        _User_Bound.meta.uId +
        ']'
      let _dBody =
        GRes.Operator.confirm[Preferences.G_LOC] +
        ' [' +
        htmlspecialchars(_User_Bound.meta.name) +
        '] ?'
      UI_Main.currentModalDialog = new UIAlertController(
        _dCaption,
        _dBody,
        2,
        function (r) {
          if (r)
            _User_Bound.remove((d) => {
              GApplication.removeUser(_User_Bound)
            })
        },
      )
    } else {
      UIToast.showLongBottom(
        GRes.User.modals.access.error.message[Preferences.G_LOC],
      )
    }
  }
  function _handleUpdateUser(event) {
    let _User_Bound = this
    let _attr = {}
    _attr[event.target.name] = event.target.value
    _User_Bound.update(_attr, function (outData) {
      event.target.afterUpdate(outData)
      if (_User_Bound instanceof CurrentUser)
        Events.emit('currentuserchange', _User_Bound.meta)
    })
  }
  function _handleChangeCurrentAccount(data) {
    UI_Main.setCurrentUser(data)
    let _localAccounts = new Accounts()
    _localAccounts.update({
      login: data.email,
      name: data.name,
      avatar: data.avatar,
    })
  }
  function _hanlePasswordChange(event) {
    let _User_Bound = this
    _User_Bound.password(event.target.value, function (d) {
      if (!!d.changedRows) {
        new UIAlertController(
          GRes.User.modals.pwdchange.caption[Preferences.G_LOC],
          GRes.User.modals.pwdchange.done[Preferences.G_LOC],
        )
      } else {
      }
    })
  }
  function _handleCommandUser(e) {
    switch (e.index) {
      case 1:
        if (GApplication.isCurrentAdmin() && e.data && e.data.uId)
          _handleSelectUser({ index: e.data.uId })
        break
      case 2:
        if (GApplication.isCurrentAdmin() && e.data && e.data.uId)
          _handleRemoveUser(e.data.uId)
        break
      default:
        break
    }
  }
  function _handleSelectUser(e) {
    let index = e.index ? e.index : null
    let _User_Bound = GApplication.getUser(index)
    if (!GApplication.isCurrentAdmin() || !_User_Bound) return
    let _win = windowManager.build(
      htmlspecialchars(_User_Bound.meta.name),
      '',
      {
        mode: 'FULL',
        width: '800px',
      },
    )
    let _mode = _User_Bound.uId === GApplication.getCurrentUserId()
    let _formUserProfile = new UI_UserFormProfile()
    _formUserProfile.on('remove', _handleRemoveUser.bind(this, [index]))
    _formUserProfile.on('remove', function () {
      _win.close()
    })
    _formUserProfile.on('update', _handleUpdateUser.bind(_User_Bound))
    _formUserProfile.on(
      'passwordchange',
      _hanlePasswordChange.bind(_User_Bound),
    )
    _formUserProfile.setDataForm(_User_Bound.meta, _mode)
    _win.setObjContent(_formUserProfile.element)
  }
  function _handleLicenseFeaturesLimit(e) {
    let _dialogFreeLic = new UIUnLicenseView(e)
    let _win = windowManager.build(
      GRes.License.types.FREE.caption[Preferences.G_LOC],
      '',
      { mode: 'FULL', width: '800px' },
    )
    _win.setObjContent(_dialogFreeLic.element)
    _dialogFreeLic.onskip = function (e) {
      _win.close()
    }
    _dialogFreeLic.onpurchase = function (e) {
      checkUnpaidOrders().then((order) => {
        if (order) handlePaymentLicenseOrder({ data: order })
        else handleCreateNewOrder()
      })
      _win.close()
    }

    checkCurrentLicense().then((lic) => {
      if (lic) {
        let license = new License(lic)
        GApplication.setCurrentLicense(license)
        UI_Main.hideDialogLicenseUpgrade()
        Events.emit('license.upgrade.check', null)
        if (_win) _win.close()
      }
    })
  }
  function _handleSettingAbout(e) {
    let _win = windowManager.build(
      GRes.Navigation.about.caption[Preferences.G_LOC],
      null,
      { mode: 'FULL', width: '800px' },
    )
    let _form = new UI_AboutForm()
    let user = GApplication.getCurrentUser()
    let unit = user.unit
    GSetting.getCurrentLicenses(unit, function (outData) {
      _form.setDataForm(outData)
      Events.emit('license.upgrade.check', null)
    })
    _form.onorderremove = _handleRemoveLicenseOrder.bind(_form)
    _form.onpayment = handlePaymentLicenseOrder.bind(_form)
    _form.onorder = handleCreateNewOrder.bind(_form)
    _form.onrefresh = handleRefreshAboutForm.bind(_form)
    _form.onupdate = function (e) {
      let _target = e.target
      //_handleCheckForUpdates({},(_res)=>{
      //	_target.loading(false)
      //})
      _handleOpenDownloadPage()
      _target.loading(false)
    }
    _win.setContent(_form.element)
    return _form
  }
  function _handleSettingAppLocal(e) {
    let _win = windowManager.build(
      GRes.Navigation.application.caption[Preferences.G_LOC],
      null,
      {
        mode: 'FULL',
        width: '800px',
      },
    )
    let _form = new UIApplicationSettingView()
    _form.configure(GSetting.getLocal())
    _form.on('update', (event) => {
      _handleUpdateAppSetting(event)
      _form.afterUpdate(true)
      //_win.close()
    })
    _win.setContent(_form.element)
  }
  function _handleUpdateAppSetting(e) {
    GAppSetting = GSetting.setLocal(e)
  }
  function _handleAffiliate(e) {
    let _win = windowManager.build(
      GRes.Navigation.affiliate.caption[Preferences.G_LOC],
      null,
      {
        mode: 'FULL',
        width: '800px',
      },
    )

    let _currentUser = GApplication.getCurrentUser()
    //let _currentUnit = GApplication.getCurrentUnit()

    let form = new UI_AffiliateEditView(_currentUser)
    form.on('bufer', _handleCopyClipboardNodeContent)
    form.on('help', _handleOpenDocs)

    Affiliate.getDetail(ajwsx).then((data) => form.setData(data))
    Affiliate.getCustomers(ajwsx).then((items) => form.setCustomers(items))

    _win.setContent(form.element)
  }
  function _handleEditCurrentUser(e) {
    let _win = windowManager.build(
      GRes.Navigation.userprofile.caption[Preferences.G_LOC],
      '',
      {
        mode: 'FULL',
        width: '800px',
      },
    )

    let _currentUser = GApplication.getCurrentUser()
    let _currentUnit = GApplication.getCurrentUnit()

    let tabView = new UITabView([
      GRes.Setting.userprofile.caption[Preferences.G_LOC],
      GRes.Setting.company.caption[Preferences.G_LOC],
    ])

    let _userForm = new UIUserDetailView()
    _userForm.on('update', _handleUpdateUser.bind(_currentUser))
    _userForm.on('passwordchange', _hanlePasswordChange.bind(_currentUser))

    _userForm.setDataForm(_currentUser.meta)
    tabView.addTab(_userForm.element)

    if (GApplication.isCurrentAdmin()) {
      let _companyForm = new UI_CompanyProfileForm()
      _companyForm.setDataForm(_currentUnit.meta)
      _companyForm.on('update', (res) => {
        _currentUnit.setData(res)
        GSetting.setCompanyProfile(res, function (_res) {
          _companyForm.afterUpdate(_res)
        })
      })
      tabView.addTab(_companyForm.element)
    }

    tabView.select(0)
    _win.setContent(tabView.element)
  }
  function _handleCompanyProfile(e) {
    if (GApplication.isCurrentAdmin()) {
      let _win = windowManager.build(
        GRes.Navigation.company.caption[Preferences.G_LOC],
        null,
        {
          mode: 'FULL',
          width: '800px',
        },
      )
      let _form = new UI_CompanyProfileForm()
      let _currentUnit = GApplication.getCurrentUnit()
      _form.setDataForm(_currentUnit.meta)
      _form.onupdate = function (e) {
        _currentUnit.setData(e)
        GSetting.setCompanyProfile(e, function (res) {
          _form.afterUpdate(res)
          _win.close()
        })
      }
      _win.setContent(_form.element)
    }
  }
  function _handleChangeUsersNum(e) {
    GApplication.numUsers(function (count) {
      UI_Head.badge(3, count)
    })
  }
  function _handleChangeFocus(event) {
    if (GApplication.isLogin()) {
      let stateAppliction = typeof event === 'boolean' ? event : false
      GApplication.hold(stateAppliction)
      if (stateAppliction) {
        GApplication.restoreInstanceState().then(
          (data) => {
            handleRestoreInctanceState(data)

            Events.emit('license.upgrade.check', null)
            if (isNeedCheckPaymentOfOrder) {
              checkCurrentLicense().then((lic) => {
                if (lic) {
                  let license = new License(lic)
                  GApplication.setCurrentLicense(license)
                  UI_Main.hideDialogLicenseUpgrade()
                  UI_Main.removeUpgradeMenuItem()
                }
              })
            }
          },
          (err) => {
            //console.log(err)
          },
        )
      }
    }
  }
  function _handleOrdersManagement() {
    try {
      //UI_SettingBox.about()
      UI_Main.screen(SCREEN_LICENSE_INDEX)
    } catch (err) {
      console.error(err)
    }
  }
  function checkCurrentLicense() {
    return new Promise((resolve, reject) => {
      let user = GApplication.getCurrentUser()
      let unit = user.unit
      GSetting.getCurrentLicenses(unit, (outData) => {
        if (Array.isArray(outData) && outData.length) {
          let lics = outData
            .filter((l) => {
              return l.state == 1
            })
            .sort((l1, l2) => {
              //сортировка по возрастанию даты создания лицензии
              return (
                (l1.create ? new Date(l1.create).getTime() : 0) <
                (l2.create ? new Date(l2.create).getTime() : 0)
              )
            })
          try {
            if (Array.isArray(lics) && lics.length) {
              resolve(lics[0])
            } else {
              resolve(null)
            }
          } catch (err) {
            reject(null)
          }
        } else {
          resolve(null)
        }
      })
    })
  }
  function checkUnpaidOrders() {
    return new Promise((resolve, reject) => {
      let user = GApplication.getCurrentUser()
      let unit = user.unit
      GSetting.getCurrentLicenses(unit, (outData) => {
        if (Array.isArray(outData) && outData.length) {
          let lics = outData
            .filter((l) => {
              return l.state != 1
            })
            .sort((l1, l2) => {
              //сортировка по возрастанию даты создания лицензии
              return (
                (l1.create ? new Date(l1.create).getTime() : 0) <
                (l2.create ? new Date(l2.create).getTime() : 0)
              )
            })

          try {
            if (Array.isArray(lics) && lics.length) resolve(lics[0])
            else resolve(null)
          } catch (err) {
            reject(err)
          }
        } else {
          resolve(null)
        }
      })
    })
  }
  function checkAffiliate() {
    Affiliate.getDetail(ajwsx).then((data) => {
      if (data && data.date) {
        UI_Main.addAffiliateMenuItem()
      }
    })
  }
  function checkForLicenseUpgrade() {
    let cLic = GApplication.getCurrentLicense()
    switch (true) {
      case cLic.type == 'PROF' &&
        typeof cLic.expires_day == 'number' &&
        cLic.expires_day < 15 &&
        cLic.expires_day > 0:
        handleLicenseNeedUpgrade(cLic)
        break
      case cLic.type == 'PROF' &&
        typeof cLic.expires_day == 'number' &&
        cLic.expires_day <= 0:
        UI_Main.addUpgradeMenuItem()
        UI_Main.hideDialogLicenseUpgrade()
        break
      case cLic.type == 'FREE':
        UI_Main.addUpgradeMenuItem()
        break
      case cLic.type == 'TRIAL' &&
        typeof cLic.expires_day == 'number' &&
        cLic.expires_day < 15 &&
        cLic.expires_day > 0:
        UI_Main.addUpgradeMenuItem()
        handleLicenseNeedUpgrade(cLic)
        break
      case cLic.type == 'TRIAL' &&
        typeof cLic.expires_day == 'number' &&
        cLic.expires_day <= 0:
        UI_Main.addUpgradeMenuItem()
        UI_Main.hideDialogLicenseUpgrade()
        break
      default:
        UI_Main.hideDialogLicenseUpgrade()
        UI_Main.removeUpgradeMenuItem()
        isNeedCheckPaymentOfOrder = false
        break
    }
  }
  function handleLicenseNeedUpgrade(event) {
    checkUnpaidOrders().then((order) => {
      if (order) {
        let dialog = UI_Main.createDialogLicenseUpgrade(new License(order))
        dialog.onupgrade = () => {
          handlePaymentLicenseOrder({ data: order })
        }
      } else {
        let dialog = UI_Main.createDialogLicenseUpgrade(event)
        dialog.onupgrade = () => {
          handleCreateNewOrder()
        }
      }
    })
  }
  function handleRefreshAboutForm() {
    let _form = this
    let user = GApplication.getCurrentUser()
    let unit = user.unit
    GSetting.getCurrentLicenses(unit, (outData) => {
      _form.setDataForm(outData)
      Events.emit('license.upgrade.check', null)
    })
  }
  function _handleSelectSettingForm(e) {
    switch (e.index) {
      case 0:
        _handleSettingAppLocal.apply(this, [e])
        break
      case 1:
        _handleEditCurrentUser.apply(this, [e])
        break
      case 2:
        _handleCompanyProfile.apply(this, [e])
        break
      case 3:
        _handleInvitePartner.apply(this, [e])
        break
      case 4:
        _handleSettingDataLine.apply(this, [e])
        break
      case 5:
        _handleSettingAbout.apply(this, [e])
        break
      default:
        _handleAppClose.apply(this, [e])
        break
    }
  }
  function _handleSelectTopDialogMenu(e) {
    switch (e.type) {
      case 'edit':
        handleEditModelCurrentScheme()
        break
    }
  }
  function handleRemoveScheme(id) {
    //let cell = this
    let scheme = GApplication.getCurrentScheme()
    if (!scheme) return

    UI_Main.currentModalDialog = new UIAlertController(
      GRes.Schemes.remove.caption[Preferences.G_LOC],
      GRes.Schemes.remove.body[Preferences.G_LOC].replace('%s', scheme.name) +
        '\n',
      2,
      function (res) {
        if (res) {
          schemesManager.remove(scheme.id, (e) => {
            if (e.error) {
              console.error(e.error)
            } else {
              handleReloadSchemesTree(() => {
                handleObjectPopTo()
              })
            }
          })
        }
      },
    )
  }
  function handleCreateScheme(id) {
    //let cell = this
    let _win = windowManager.build(
      GRes.Schemes.create.caption[Preferences.G_LOC],
      '',
      {
        mode: 'MODAL',
        width: '600px',
        height: '300px',
      },
    )
    let scheme = GApplication.getCurrentScheme()
    const form = new UISchemeCreateProfileForm()
    form.setDataForm({ parent: scheme.id })
    form.on('update', (data) => {
      let user = GApplication.getCurrentUser()
      let newScheme = new Scheme(data)
      newScheme.unit = user.unit
      newScheme.author = user.uId

      schemesManager.create(newScheme.attr, (e) => {
        if (e.error) {
          console.error('ERROR CREATE NEW SCHEME', e.error)
        } else {
          if (e.responseData && e.responseData.insertId) {
            newScheme.id = e.responseData.insertId
            GApplication.setCurrentScheme(newScheme)
            handleReloadSchemesTree(() => {
              objsList.select(newScheme.id)
            })
          }
        }
        _win.close()
      })
    })
    _win.setContent(form.element)
  }
  function handleEditModelCurrentScheme() {
    let _win = windowManager.build(
      GRes.Schemes.modelEditor.caption[Preferences.G_LOC],
      '',
      { mode: 'FULL' },
    )
    let scheme = GApplication.getCurrentScheme()
    const workArea = new UIChartWorkArea(GChartRes)
    workArea.load(scheme.model)
    workArea.on('save', (data) => {
      scheme.model = data
      schemesManager.update(scheme.id, scheme.attr, (e) => {
        GApplication.setCurrentScheme(scheme)
        schemeArea.load(scheme.model)
        _win.close()
      })
    })
    workArea.on('datasource', (data) => {
      scheme.model = workArea.model
      handleEditChartDataProxy.apply(scheme, [data])
    })
    workArea.on('export', () => {
      console.log('export', 'Export', JSON.stringify(scheme))
      handleExportData(scheme)
    })

    _win.setContent(workArea.element)
  }
  function handleEditChartDataProxy(node) {
    let scheme = this
    let win = windowManager.build(
      GRes.SchemeProxy.caption[Preferences.G_LOC],
      null,
      { mode: 'FULL', width: '800px' },
    )
    let form = new UIGChartDataProxyConfiguratorView()
    let proxy = new SchemaProxy(scheme.proxy)

    if (node) {
      //PROXY FILTER BY NODE
      let name = node.name
      let nodeProxy = proxy.get(name)

      let _incoming = []
      let _outgoing = []

      Object.keys(node.exports).forEach((key) => {
        let rows = nodeProxy
          ? nodeProxy.incoming.filter((it) => it.parameter == key)
          : []
        let it = node.exports[key]

        _incoming.push({
          node: node.name,
          parameter: key,
          type: it.type,
          parameterId: 0 in rows ? rows[0].parameterId : null,
        })
      })

      Object.keys(node.invocations).forEach((key) => {
        let it = node.invocations[key]
        let rows = nodeProxy
          ? nodeProxy.outgoing.filter((row) => row.type == it.type)
          : []

        _outgoing.push({
          node: node.name,
          type: it.type,
          parameterId: 0 in rows ? rows[0].parameterId : null,
          value: 0 in rows ? rows[0].value : null,
        })
      })
      //PROXY
      form.incoming = _incoming
      form.outgoing = _outgoing
    } else {
    }

    form.on('cell.pick', handleEquipmentParametersPick)
    form.on('save', (data) => {
      //PROXY MERGE PROXY

      console.log('PROXY MERGE PROXY', data)

      let schemeProxy = new SchemaProxy(scheme.proxy)

      let newProxy = new SchemaProxy()
      if ('incoming' in data) {
        data.incoming.forEach((it) => {
          if (it.parameterId) {
            let nodeProxy = newProxy.getOrCreate(it.node)
            let _item = new SchemaProxyIncomingItem(it)
            nodeProxy.push(_item)
          }
        })
      }
      if ('outgoing' in data) {
        data.outgoing.forEach((it) => {
          if (it.parameterId) {
            let nodeProxy = newProxy.getOrCreate(it.node)
            let _item = new SchemaProxyOutgoingItem(it)
            nodeProxy.push(_item)
          }
        })
      }

      if (newProxy.isEmpty && node) schemeProxy.delete(node.name)
      else if (!newProxy.isEmpty && node) schemeProxy.assign(newProxy)
      else schemeProxy = newProxy

      scheme.proxy = schemeProxy.data

      //PROXY
      win.close()
    })

    win.setContent(form.element)
  }
  function handleExportData(e) {
    let win = windowManager.build(`Export Data Model`, null, {
      mode: 'FULL',
      width: '600px',
    })
    let form = new UIChartModelExportView()
    form.load(e)
    form.on('save', () => {
      downloadJSON(JSON.stringify(e), 'model.json', 'text/plain')
    })
    win.setContent(form.element)
  }
  function handleEditProfileCurrentScheme() {
    let cell = this
    let scheme = GApplication.getCurrentScheme()
    let _win = windowManager.build(
      GRes.Schemes.profile.caption[Preferences.G_LOC],
      '',
      {
        mode: 'MODAL',
        width: '600px',
        height: '300px',
      },
    )
    const form = new UISchemeProfileForm()
    form.setDataForm(scheme.profile)
    form.on('update', (data) => {
      scheme.data = data
      schemesManager.update(scheme.id, scheme.profile, (e) => {
        GApplication.setCurrentScheme(scheme)
        cell.setName(scheme.name)
        cell.setDescription(scheme.description)
        objsBox.setData(Object.assign(scheme.profile, scheme.meta))
        _win.close()
      })
    })
    _win.setContent(form.element)
  }
  function handleUpdateProfileCurrentScheme(data) {
    if (data instanceof Object && data.attr instanceof Object) {
      let scheme = GApplication.getCurrentScheme()
      scheme.data = data.attr

      schemesManager.update(scheme.id, scheme.profile, (e) => {
        GApplication.setCurrentScheme(scheme)
        let cell = objsList.getNodeAt(scheme.id)
        if (
          cell instanceof UITreeItemCell ||
          cell instanceof UITreeSectionCell
        ) {
          cell.setName(scheme.name)
          cell.setDescription(scheme.description)
        }
        objsBox.setData(Object.assign(scheme.profile, scheme.meta))
      })
    }
  }
  function handleUserSignIn(e) {
    if (e.code === 200) {
      let _user = new CurrentUser(e.user, ajwsx)
      let _unit = new Unit(e.unit)
      let _license = new License(e.license)

      GApplication.sessionId = e.session

      GApplication.setCurrentUser(_user)
      GApplication.setCurrentUnit(_unit)
      GApplication.setCurrentLicense(_license)

      UI_Main.setArchiveFilterData({ users: e.users, lines: e.lines })
      if (e.lines instanceof Array) updateDataLine(e.lines)
      if (e.users instanceof Array) updateUsers(e.users)

      //if (e.visitors instanceof Array) updateVisitors(e.visitors)
      //if (e.dialogs instanceof Array) updateDialogs(e.dialogs)

      UI_Main.setIVersion(_license.isFull)

      UI_Main.setCurrentUser(_user.meta)
      UI_Main.setCurrentUnit(_unit.meta)
      UI_Main.setDataLines(GApplication.assignedLines)

      if (!GAppSetting.togreet) _handleGreeting()
      Events.emit('license.upgrade.check', null)
      Events.emit('affiliate.check', null)
    }
  }
  function handleRestoreInctanceState(data) {
    let _unit = new Unit(data.unit)

    //let _license 	= 	new License(e.license)
    //GApplication.setCurrentLicense(_license)
    GApplication.setCurrentUnit(_unit)

    if (data.lines instanceof Array) updateDataLine(data.lines)
    if (data.users instanceof Array) updateUsers(data.users)
    if (data.visitors instanceof Array) updateVisitors(data.visitors)
    //if (data.dialogs instanceof Array) updateDialogs(data.dialogs)
  }
  function updateUsers(users) {
    Object.keys(GApplication.Users).forEach((uId) => {
      let it = users.find((item) => item.uId == uId)
      if (!it) {
        let user = GApplication.getUser(uId)
        GApplication.removeUser(user)
      }
    })

    users.forEach((user) => {
      GApplication.setUser(user, function (_user) {
        _user.element = UIUsersActivityView.addRow(_user.meta)
      })
    })
    Events.emit('changeusernum', null)
  }
  function updateVisitors(visitors) {
    Object.keys(GApplication.Visitors).forEach((vId) => {
      let dialog = GApplication.getDialog(vId)
      if (!dialog) {
        let it = visitors.find((item) => item.vId == vId)
        if (!it) {
          let visitor = GApplication.getVisitor(vId)
          if (visitor && GAppSetting.visitorclear)
            GApplication.removeVisitor(vId)
          else if (visitor) visitor.setOffline()
        }
      }
    })

    visitors.forEach((visitor) => {
      visitor.users = visitor.users.map((_id) => GApplication.getUser(_id))
      GApplication.setVisitor(visitor, {
        oncreate: function (_visitor) {
          _visitor.element = UI_VisitorBox.addRow(_visitor.meta, _visitor.tabs)
        },
      })
    })

    Events.emit('changevisitornum', null)
  }
  function launchApplication(params) {
    let target = this instanceof HTMLElement ? this : document.body
    GApplication.clearUser()
    let localAccounts = new Accounts()

    let lastAccount = localAccounts.last()
    if (lastAccount && lastAccount.isLogin) {
      setTimeout(() => {
        signIn({
          login: lastAccount.login,
          password: lastAccount.password,
          endpoint: GApplication.platformEndpoint,
        }).then(
          (res) => {
            localAccounts.add(
              new AccountItem({
                login: lastAccount.login,
                password: lastAccount.password,
                name: res.user.name,
                avatar: res.user.avatar,
                isLogin: true,
                time: new Date().getTime(),
              }),
            )
            handleUserSignIn(res)
          },
          (err) => {
            initSignInModule.apply(target, [localAccounts, params])
            console.error(err)
          },
        )
      }, 100)
    } else {
      initSignInModule.apply(target, [localAccounts, params])
    }
  }
  function initSignInModule(localAccounts, params) {
    let target = this
    if (!(signInModuleForm instanceof UIUserAuthForm)) {
      signInModuleForm = new UIUserAuthForm(localAccounts)

      signInModuleForm.on('login', _handleSignIn)
      signInModuleForm.on(
        'verify',
        _handleVerifyAccountExist.bind(signInModuleForm),
      )
      signInModuleForm.on('signup', _handleSignUp.bind(signInModuleForm))
      signInModuleForm.on(
        'reset_password',
        _handleResetPassword.bind(signInModuleForm),
      )
      signInModuleForm.on(
        'set_password',
        _handleSetPassword.bind(signInModuleForm),
      )

      target.appendChild(signInModuleForm.element)

      if (params instanceof Object) {
        if ('event' in params) {
          let inData = new Object()
          if ('token' in params) {
            inData.token = params.token.decodeToken()
          }
          if (params.event === 'signup')
            signInModuleForm.sendEvent({ type: 'signup', data: inData })
        }
      }
    }
  }
  function _handleSignIn(data) {
    let localAccounts = new Accounts()
    signIn({
      login: data.login,
      password: data.password,
      endpoint: GApplication.platformEndpoint,
    }).then(
      (res) => {
        console.log(res)
        localAccounts.add(
          new AccountItem({
            login: data.login,
            password: data.password,
            name: res.user.name,
            avatar: res.user.avatar,
            isLogin: true,
            time: new Date().getTime(),
          }),
        )

        if (signInModuleForm instanceof UIUserAuthForm)
          signInModuleForm.element.remove()
        signInModuleForm = null

        handleUserSignIn(res)
      },
      (err) => {
        console.error(err)
        if (signInModuleForm instanceof UIUserAuthForm)
          signInModuleForm.setResponce(err)
      },
    )
  }
  function signIn(data) {
    lockAutoLogout = true
    console.log('user.signIn', data)
    return new Promise((resolve, reject) => {
      ajwsx.query('user.signIn', data, function (response) {
        if (response?.error || !response) {
          lockAutoLogout = false
          reject(response.error.code)
        } else if (response.responseData) {
          setTimeout(() => {
            lockAutoLogout = false
          }, 5000)
          resolve(response.responseData)
        } else {
          lockAutoLogout = false
          reject(null)
        }
      })
    })
  }
  function _handleSignUp(data) {
    let _form = this
    data.language = Preferences.G_LOC
    let _auth = { login: iData.data.email, password: iData.data.passwd }

    ajwsx.query('user.signUp', data, _handleCompleateSignUp)

    function _handleCompleateSignUp(_res) {
      if (_res.status) _form.sendEvent({ type: 'user.signIn', data: _auth })
      else _form.sendEvent({ type: 'return', data: _res })
    }
  }
  function _handleResetPassword(data) {
    let _form = this
    data.language = Preferences.G_LOC
    let iData = { action: 'reset_password', data: data }
    ajwsx.query(iData, _handleRequest)

    function _handleRequest(_res) {
      _form.sendEvent({ type: 'reset_password', data: _res })
    }
  }
  function _handleSetPassword(data) {
    let _form = this
    data.language = Preferences.G_LOC

    let iData = { action: 'set_password', data: data }
    let _auth = { login: iData.data.email, password: iData.data.passwd }

    ajwsx.query(iData, _handleRequest)

    function _handleRequest(_res) {
      if (_res.status) _form.sendEvent({ type: 'signin', data: _auth })
      else if (!_res.status)
        _form.sendEvent({ type: 'set_password', data: _res })
    }
  }
  function _handleRemoveLicenseOrder(e) {
    let _form = this
    UI_Main.currentModalDialog = new UIAlertController(
      GRes.License.remove.caption[Preferences.G_LOC],
      GRes.License.remove.body[Preferences.G_LOC] + ' ' + e.id + ' ? \n',
      2,
      function (res) {
        if (res) {
          GSetting.removeLicenseOrder(e.id, function (_res) {
            e.target.remove()
            _form.afterRemove(_res)
            Events.emit('license.upgrade.check', null)
          })
        }
      },
    )
  }
  function handlePaymentLicenseOrder(e) {
    let _parentForm = this
    let _data = e.data
    let __windowNewLicense = windowManager.build(
      GRes.Payment.create[Preferences.G_LOC] + ' #' + _data.id,
      '',
      {
        mode: 'FULL',
        width: '800px',
      },
    )
    let _formPayment = new UI_PaymentForm()
    _formPayment.setDataForm(_data)
    _formPayment.onorders = function (e) {
      _handleOrdersManagement()
      __windowNewLicense.close()
    }
    _formPayment.onbank = function (e) {
      let currentUser = GApplication.getCurrentUser()
      let dataPayment = Object.assign(_data, {
        email: currentUser.meta.email,
        phone: currentUser.meta.phone,
      })

      GSetting.createPayment(dataPayment, function (_payment) {
        openExternalLink(_payment.confirmurl)
        isNeedCheckPaymentOfOrder = true
        __windowNewLicense.close()
      })
    }
    _formPayment.oninvoice = function (e) {
      let _currentUnit = GApplication.getCurrentUnit()
      _data.unit = _currentUnit.meta
      GSetting.createInvoicePayment(_data, function (data) {
        let _winName = 'invoice_' + _data.id + '.pdf'
        let _browser = detect.parse(navigator.userAgent).browser.family
        if (_browser === 'Chrome' || _browser === 'Safari') {
          downloadPDF(_winName, _arrayBufferToBase64(data.data))
        } else {
          let _win = window.open()
          let _iframe = GFrame.createFull()
          _iframe.src =
            'data:application/pdf;base64,' + _arrayBufferToBase64(data.data)
          _win.document.body.appendChild(_iframe)
          _win.document.title = _winName
        }

        __windowNewLicense.close()
      })
    }
    __windowNewLicense.setObjContent(_formPayment.element)
  }
  function handleCreateNewOrder(e) {
    let parentForm = this
    let _win = windowManager.build(GRes.License.create[Preferences.G_LOC], '', {
      mode: 'FULL',
      width: '800px',
    })
    let user = GApplication.getCurrentUser()
    let unit = user.unit

    GSetting.getCurrentBaseRate('RUB', function (outData) {
      if (outData && outData.error == null) {
        let formNewLicense = new UI_CreateLicenseForm(outData.responseData)
        formNewLicense.onupdate = function (data) {
          data = Object.assign(data, { unit: unit })
          GSetting.createLicense(data, function (res) {
            if (res.error) {
            } else {
              let _lic = res.responseData
              if (parentForm) parentForm.insert(_lic)
              handlePaymentLicenseOrder({ target: _win, data: _lic })
            }
            _win.close()
            Events.emit('license.upgrade.check', null)
          })
        }
        _win.setObjContent(formNewLicense.element)
      } else {
        //
      }
    })
  }
  function _handlePageOpen(e) {
    let _content = document.createElement('iframe')
    _content.src = e.url
    _content.width = '100%'
    _content.height = '100%'
    _content.setAttribute('frameborder', '0')
    _content.setAttribute('sandbox', 'allow-same-origin')

    let win = windowManager.build()
    win.Open(htmlspecialchars(e.title), '', { mode: 'FULL' }, function (gWin) {
      gWin.setObjContent(_content)
    })
  }
  function _handleVerifyAccountExist(e) {
    let _main = this
    switch (e.key) {
      case 'email':
        User.accountExist(e.value, (e) =>
          _main.sendEvent({ type: 'account_exist', data: e }),
        )
        break
      case 'phone':
        User.phoneExist(e.value, (e) =>
          _main.sendEvent({ type: 'phone_exist', data: e }),
        )
        break
      default:
        break
    }
  }
  function _handleStartBoxCommand(e) {
    if (e instanceof Object) {
      GApplication.sendCommand(e.type + (e.val === 0 ? 'On' : 'Off'), (res) => {
        console.log(res)
      })
    }
  }
  function _handleOpenTestPage(e) {
    let _lines = GApplication.Lines
    if (e.index > 0) {
      let _cLine = _lines[e.index] ? _lines[e.index].meta : null
      if (_cLine) {
        let _href =
          GRes.App.source.widget.url +
          'widget-simulate.php?id=' +
          _cLine.id +
          '&' +
          'key=' +
          _cLine.hash +
          '&' +
          'ver=' +
          GRes.App.ver

        openExternalLink(_href)
      }
    }
  }
  function _handleOpenDocs(e) {
    let _href =
      GRes.App.source.docs.url +
      '?ver=' +
      GRes.App.ver +
      (e.section ? '&SECTION=' + e.section : '') +
      (e.index ? '&INDEX=' + e.index : '') +
      (e.tindex ? '&TINDEX=' + e.tindex : '')
    openExternalLink(_href)
  }
  function _handleCopyClipboardNodeContent(e) {
    if (e.node instanceof HTMLTextAreaElement) {
      try {
        clipboard.writeText(e.node.value)
        UI_Main.currentModalDialog = new UIAlertController(
          GRes.Buffer.caption[Preferences.G_LOC],
          GRes.Buffer.message.copysuccess[Preferences.G_LOC],
          0,
        )
      } catch (err) {
        UI_Main.currentModalDialog = new UIAlertController(
          GRes.Buffer.caption[Preferences.G_LOC],
          GRes.Buffer.message.copyerr[Preferences.G_LOC],
          0,
        )
      }
    }
  }
  function _handleOpenDownloadPage() {
    openExternalLink(GRes.App.source.download.url)
  }
  function initUIApplication(params) {
    let target = this
    target.appendChild(UI_Main.Page)
    //Добавляем на страницу библиотеку SVG
    //Лучше ее добавлять из модуля редактора/вьювера схем
    target.appendChild(UIElementsSVGLibraly.build())
    //

    tmrUpdateWorkDesk = setInterval(() => {
      Events.emit('time', new Date())
    }, 5000)
    launchApplication.apply(target, [params])
    _handleCheckForUpdates({ silentlatest: true })
  }
  function _handleCheckForUpdates(option, callback) {
    let _silentlatest =
      option instanceof Object && typeof option.silentlatest === 'boolean'
        ? option.silentlatest
        : false
    GSetting.updateApplication(function (e) {
      let _res = JSON.parse(e)
      _res.incompatible = versionCompare(_res.version, _res.compatibility)
      _res.available = versionCompare(_res.version, _res.latest)

      if (_res.available === -1) {
        if (_res.incompatible === -1) {
          let _message =
            GRes.Update.messages.incompatible[Preferences.G_LOC] +
            '. ' +
            GRes.Update.messages.current[Preferences.G_LOC] +
            ' ' +
            GRes.App.ver +
            ' (' +
            GRes.App.ver_name +
            '). ' +
            GRes.Update.messages.compatible[Preferences.G_LOC] +
            ' ' +
            _res.compatibility +
            '. ' +
            GRes.Update.messages.update[Preferences.G_LOC] +
            '?'

          let notice = new UI_MessageBox(
            GRes.Update.captions.update[Preferences.G_LOC],
            _message,
            {
              ml: UI_MessageBox.MessageLevel.SYSTEM,
              mb: UI_MessageBox.MessageButtons.Upload,
              sound: true,
              target: document.body,
            },
          )
          notice.on('result', function (e) {
            switch (e.DialogResult) {
              case 400: //UPLOAD
                _handleOpenDownloadPage() //from Web
                //_handleSetupUpload(_res); //from Electron
                break
            }
          })
          notice.slideUp(200)
        } else {
          let _message =
            GRes.Update.messages.available[Preferences.G_LOC] +
            '. ' +
            GRes.Update.messages.latest[Preferences.G_LOC] +
            ': [' +
            _res.latest +
            '] ' +
            GDate.format(new Date(_res.date)) +
            '. ' +
            GRes.Update.messages.current[Preferences.G_LOC] +
            ': ' +
            GRes.App.ver +
            ' (' +
            GRes.App.ver_name +
            '). ' +
            GRes.Update.messages.update[Preferences.G_LOC] +
            '?'

          let notice = new UI_MessageBox(
            GRes.Update.captions.update[Preferences.G_LOC],
            _message,
            {
              ml: UI_MessageBox.MessageLevel.SYSTEM,
              mb: UI_MessageBox.MessageButtons.UploadCancel,
              sound: true,
              target: document.body,
            },
          )
          notice.on('result', function (e) {
            switch (e.DialogResult) {
              case UI_MessageBox.DialogResult.UPLOAD: //UPLOAD
                _handleOpenDownloadPage() //from Web
                //_handleSetupUpload(_res); //from Electron
                break
            }
          })
          notice.slideUp(200)
        }
      } else if (!_silentlatest) {
        let _message = GRes.Update.messages.islatest[Preferences.G_LOC] + '.'
        new UIAlertController(
          GRes.Update.captions.update[Preferences.G_LOC],
          _message,
          0,
        )
      }

      if (typeof callback === 'function') callback(_res)
    })
  }
  function _handleFeedBack(event) {
    let _devices = GApplication.Devices
    let _win = windowManager.build(
      GRes.FeedBack.caption[Preferences.G_LOC],
      null,
      { mode: 'FULL' },
    )
    let _form = new UI_FeedBackForm()
    _form.configure(_devices)
    _form.on('submit', (data) => {
      GApplication.feedBack(data, (_res) => {
        if (_res.error == null)
          UIToast.showShortBottom(GRes.Modal.sendmail.done[Preferences.G_LOC])
        else console.error(error)
      })
      _win.close()
    })
    _win.setContent(_form.element)
  }
  function _handleGreeting(event) {
    let _win = windowManager.build(
      GRes.Greeting.caption[Preferences.G_LOC],
      null,
      { mode: 'FULL' },
    )
    let _form = new UIGreetingFormView()
    _form.configure({
      url: GRes.Greeting.source[Preferences.G_LOC],
      togreet: GAppSetting.togreet,
    })
    _form.on('update', (event) => {
      let _settings = Object.assign({}, GAppSetting)
      _settings.togreet =
        event && typeof event.togreet == 'boolean' ? event.togreet : false
      GAppSetting = GSetting.setLocal(_settings)
      _win.close()
    })
    _win.setContent(_form.element)
  }
  function handleReloadSchemesTree(callback) {
    let filter = new SchemesFilter({ unit: 1 })
    schemesManager.find(filter, (res) => {
      console.log('schemesManager', res)
      if (res.error) {
        console.error(res.error)
      } else {
        objsList.delegate.dataSourse = new SchemesDataSourse(res.responseData)
        objsList.reloadData()
        objsList.openNodes(iStateStorage.load())
        if (typeof callback == 'function') callback(res)
      }
    })
  }
  function handleReloadEquipmentTree(callback) {
    let filter = new IEquipmentsFilter({ unit: 1 })
    console.log('#handleReloadEquipmentTree/1', filter)
    equipmentsManager.tree(filter, (res) => {
      console.log('#handleReloadEquipmentTree', filter, res)
      if (res.error) {
        console.error(res.error)
      } else {
        let dataSource = new EquipmentsDataSourse(res.responseData)
        console.log(dataSource, dataSource.count)
        equipmentsBox.list.delegate.dataSourse = dataSource //new SchemesDataSourse(res.responseData)
        console.log('EQUIPMENTS RELOAD')
        equipmentsBox.list.reloadData()
        //objsList.openNodes(iStateStorage.load())
        if (typeof callback == 'function') callback(res)
      }
    })
  }
  function stopApplication() {
    let target = document.body
    UI_Main.setTitle(GRes.App.name, false)
    GApplication.clearData()
    UI_Main.clearInterface()
    isLaunch = false
    target.innerHTML = ''
  }

  console.log('Application in STARTED!')
  //10: {type: 2, name: "Ia"}
  //11: {type: 2, name: "Ib"}
  //12: {type: 2, name: "Ic"}
  //13: {type: 1, name: "Va"}
  //14: {type: 1, name: "Vb"}
  //15: {type: 1, name: "Vc"}
  console.log('SET INTERVAL!')
  // setTimeout(()=>{
  // 	handleReloadSchemesTree()
  // 	handleReloadEquipmentTree()
  // },1000)

  let tmr = setInterval(() => {
    //let event = {
    //	data: [
    //		{__data: {id: 10, value: (20 + Math.random() * 3).toFixed(2)}},
    //		{__data: {id: 11, value: (20 + Math.random() * 3).toFixed(2)}},
    //		{__data: {id: 12, value: (20 + Math.random() * 3).toFixed(2)}},
    //		{__data: {id: 13, value: (200 + Math.random() * 30).toFixed(2)}},
    //		{__data: {id: 14, value: (200 + Math.random() * 30).toFixed(2)}},
    //		{__data: {id: 15, value: (200 + Math.random() * 30).toFixed(2)}},
    //		{__data: {id: 16, value: (1000 + Math.random() * 30).toFixed(2)}}
    //	]}
    //Events.emit('node.onEvent', event)

    let proxy = new SchemaProxy(scheme.proxy)
    let map = proxy.map
    let ids = Object.keys(map)
    if (ids instanceof Array && ids.length) {
      ladgerManager.current(ids, (res) => {
        console.log('res = ', res)
        if (res == null) return
        if (res.error) {
          console.error(res.error)
        } else if (res.responseData instanceof Array) {
          let _data = []
          let arr = res.responseData

          ids.forEach((id) => {
            //В этом цикле мы обходим параметры которые мы запрашивали, а не которые пришли
            let _rows = map[id]
            let parameterData = null
            arr.forEach((it) => {
              //и ищем его среди тех, которые пришли
              console.log('it', it)
              if (it.id == id) parameterData = it
            })

            console.log(parameterData)

            if (_rows)
              _rows.forEach((_row) => {
                if (parameterData != null) {
                  switch (parameterData.type) {
                    case 'float':
                      _row.value = !isNaN(parseFloat(parameterData.value))
                        ? parseFloat(parameterData.value)
                        : 0.0
                      break
                    case 'int':
                    case 'word':
                      _row.value = !isNaN(parseInt(parameterData.value))
                        ? parseInt(parameterData.value)
                        : 0.0
                      break
                    case 'bool':
                      _row.value = Boolean(parameterData.value)
                    default:
                      _row.value = parameterData.value
                      break
                  }
                } else {
                  _row.value = '?'
                }

                _data.push(_row)
              })
          })
          schemeArea.publish(_data)
        }

        // let row = { parameter: "CurrentA",
        // parameterId: 10,
        // property: "Current",
        // propertyId: 2,
        // time: "2024-08-01T07:33:50.000Z",
        // type: "float",
        // value: "220", }
      })
    }
  }, 1000)

  clearInterval(tmr)
  //clearInterval(tmr)

  setTimeout(() => {
    let filter = new FeedbacksFilter({ unit: 1 })
    let rows = feedbacksManager.find(filter)

    console.log(rows)
    // let user = GApplication.getCurrentUser()
    // let newDataset = new Dataset()
    // newDataset.parent = null
    // newDataset.name = 'dataset 5'
    // newDataset.description = 'decription of new dataset 5'
    // newDataset.unit = user.unit
    // newDataset.author = user.uId
    // let proxy = new DatasetProxy()
    // proxy.ids = [10, 11, 12, 13, 14, 15]
    // proxy.level = HistoryLevels.CURRENT
    // proxy.aggregate = AggregateTypes.AVG
    // proxy.dateStart = '2024-10-10 00:00:00'
    // proxy.dateFinish = '2024-10-11 00:00:00'
    // newDataset.proxy = proxy
    // try { datasetsManager
    //     .create(DatasetJSONEncoder.attributes(newDataset))
    //     .then((e) => {
    //       console.log(e)
    //       if (e.responseData && e.responseData.insertId) {
    //         newDataset.id = e.responseData.insertId
    //         console.log('newDataset = ', newDataset)
    //         UIToast.show(
    //           'Create new dataset is Success! id = ' + newDataset.id,
    //           UIToast.LONG,
    //           UIToast.POSITION_CENTER
    //         )
    //       }
    //     })
    //     .catch((e) => {
    //       console.error('ERROR CREATE NEW DATASET', e.error)
    //     })
    // } catch (err) {
    //   console.error(err)
    // }
    // newDataset.id = 13
    // newDataset.name = 'dataset 5 [updated]'
    // newDataset.description = 'Обновленный датасет 5'
    // let proxy1 = new DatasetProxy()
    // ;(proxy1.ids = [1, 2, 3, 10, 11, 12, 13, 14, 15]),
    //   (proxy1.names = ['Ia', 'Ib', 'Ic', 'Ua', 'Ub', 'Uc']),
    //   (proxy1.values = ['$1+$2', '$1+$3']),
    //   (newDataset.unit = user.unit)
    // newDataset.author = user.uId
    // newDataset.proxy = proxy1
    // console.log('dataset ATTR = ', DatasetJSONEncoder.attributes(newDataset))
    // try {
    //   datasetsManager
    //     .update(13, DatasetJSONEncoder.attributes(newDataset))
    //     .then((e) => {
    //       console.log('update = ', e)
    //       UIToast.show(
    //         `Dataset id: ${newDataset.id}  update is Success!`,
    //         UIToast.LONG,
    //         UIToast.POSITION_CENTER
    //       )
    //     })
    //     .catch((e) => {
    //       console.error('ERROR UPDATE DATASET', e.error)
    //     })
    // } catch (err) {
    //   console.error(err)
    // }
    // try {
    //   console.log('getDatasetTree')
    //   let filter = new DatasetsFilter({ unit: 1 })
    //   datasetsManager
    //     .find(filter)
    //     .then((res) => {
    //       console.table(res)
    //     })
    //     .catch((err) => {
    //       console.error(err)
    //     })
    // } catch (err) {
    //   console.error(err)
    // }
    // try {
    //   let id = 13
    //   console.log('getDatasetById', id)
    //   datasetsManager.get(id)
    //   .then((res) => {
    //     let dataset = DatasetJSONDecoder.parse(res) //new Dataset(res.responseData)
    //     console.log(dataset)
    //   })
    // } catch(err) {
    //   console.error(err)
    // }
    // try {
    //   let id = 2
    //   console.log('datasetRemove')
    //   datasetsManager.remove(id)
    //   .then((res) => {
    //     console.log(res)
    //   }).catch((err)=>{
    //     console.error(err)
    //   })
    // } catch(err) {
    //   console.error(err)
    // }
    // let mockDatasetProxy = new DatasetProxy()
    // mockDatasetProxy.ids = [10, 11, 15]
    // mockDatasetProxy.level = 2
    // mockDatasetProxy.aggregate = 'AVG' //, -- list Of parameters
    // mockDatasetProxy.dateStart = '2024-12-03 00:00:00.000' //, -- start datetime
    // mockDatasetProxy.dateFinish = '2024-12-03 23:29:59.999' //, -- finish datetime
    // ;(mockDatasetProxy.frequency = 0.5), //-- period of data (frequency)
    //   (mockDatasetProxy.sort = null) //'`10` DESC',  -- list of sort
    // mockDatasetProxy.page = 0 //, -- page number
    // mockDatasetProxy.offset = 100 //NULL -- page offset
    // //1
    // ladgerManager
    //   .crossValues(mockDatasetProxy)
    //   .then((res) => {
    //     console.log('ladgerManager.crossValues')
    //     console.table(res)
    //   })
    //   .catch((err) => {
    //     console.error(err)
    //   })
    // //2
    // ladgerManager
    //   .crossSyncPhasingValues(mockDatasetProxy)
    //   .then((res) => {
    //     console.log('ladgerManager.crossSyncPhasingValues')
    //     console.table(res)
    //   })
    //   .catch((err) => {
    //     console.error(err)
    //   })
    // //3
    // ladgerManager
    //   .crossAvgValues(mockDatasetProxy)
    //   .then((res) => {
    //     console.log('ladgerManager.crossAvgValues')
    //     console.table(res)
    //   })
    //   .catch((err) => {
    //     console.error(err)
    //   })
    // //4 getCrossHistoryValues
    // ladgerManager
    //   .getCrossHistoryValues(mockDatasetProxy)
    //   .then((res) => {
    //     console.log('ladgerManager.getCrossHistoryValues')
    //     console.table(res)
    //   })
    //   .catch((err) => {
    //     console.error(err)
    //   })
    // //5 getValues(request)
    // ladgerManager
    //   .getValues(mockDatasetProxy)
    //   .then((res) => {
    //     console.log('ladgerManager.getValues')
    //     console.table(res)
    //   })
    //   .catch((err) => {
    //     console.error(err)
    //   })
    // //6 getAggregateValues(request)
    // ladgerManager
    //   .getAggregateValues(mockDatasetProxy)
    //   .then((res) => {
    //     console.log('ladgerManager.getAggregateValues')
    //     console.table(res)
    //   })
    //   .catch((err) => {
    //     console.error(err)
    //   })
  }, 5000)
  /* function _handleSetupUpload(e){
		ipcRenderer.send("grv-app-setup-upload", e);
	};
	function _handleExitAndUpdate(e){
		ipcRenderer.send("grv-exit-and-update", e);
	};
	function _handleDidUploadSetupFile(info){
		let notice = new UI_MessageBox(
			GRes.Update.captions.update[Preferences.G_LOC],
			GRes.Update.messages.exitAndUpdate[Preferences.G_LOC], 
			{
				ml: UI_MessageBox.MessageLevel.SYSTEM,
				mb: UI_MessageBox.MessageButtons.Ok,
				sound: true,
				target: document.body,
			});
			notice.on("result",function(e){
				switch (e.DialogResult){
					case UI_MessageBox.DialogResult.OK: 		//OK
						_handleExitAndUpdate(info);
					break;	
				};
			});
		notice.slideUp(200)
	};
	function _handleErrorUploadSetupFile(e){
		
	}; */

  //initUIApplication.apply(document.body, [params]);
}
