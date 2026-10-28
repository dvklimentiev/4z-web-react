import * as XLSX from 'xlsx'
import GRes from 'GRes'
import UIToast from 'UIKit/Toast'
import UIAlertController from 'UIKit/AlertController'
import Dataset from '@/core/dataset/Dataset.js'
import DatasetsFilter from '@/core/dataset/DatasetsFilter.js'
import DatasetJSONEncoder from '@/core/dataset/DatasetJSONEncoder.js'
import DatasetJSONDecoder from '@/core/dataset/DatasetJSONDecoder.js'
import DatasetProxyJSONEncoder from '@/core/dataset-proxy/DatasetProxyJSONEncoder'
import DatasetProxy from '@/core/dataset-proxy/DatasetProxy.js'
import HistoryLevels from '@/core/ladger/HistoryLevels.js'
import AggregateTypes from '@/core/ladger/AggregateTypes.js'
import DatasetsDataSource from '@/core/dataset/DatasetsDataSource.js'
import { windowManager } from '@/core/index'

import UIView from 'UIKit/View'
import Preferences from 'Lib/preferences'
import UITreeView from 'UIKit/TreeView/UITreeView.js'
import UIArchiveDetailView from '../../archive/view/UIArchiveDetailView'
import UIArchiveSettings from 'UI/archive/ArchiveSettings'
import UI_AnalyticsDelegate from '../../archive/ArchiveDelegate'
import UIArchiveCreateProfileForm from 'UI/archive/manager/UIArchiveCreateProfileForm.js'
import UIArchiveProfileForm from 'UI/archive/manager/UIArchiveProfileForm.js'
import UIParametersPicker from '@/modules/parametersPicker/view/UIParametersPicker'
import IEquipmentsFilter from '@/core/equipments/IEquipmentsFilter'
import { formatDate } from '@/helpers/utils'

import './main.scss'

export default class UIArchiveActivityView extends UIView {
  constructor({ datasetsManager, ladgerManager, equipmentsManager }) {
    super()
    let bound = this
    let pref = new Preferences()
    this.currentUser = null
    this.currentDataset = null
    this.currentParams = []
    this.hidden = []

    bound.dataSets = new UITreeView()

    const handleFetchAll = () => {
      let filter = new DatasetsFilter({ unit: 1 })
      datasetsManager
        .find(filter)
        .then((resData) => {
          const dataSource = new DatasetsDataSource(resData)
          this.dataSets.delegate.dataSource = dataSource
          this.dataSets.reloadData()
        })
        .catch((err) => {
          console.error(err)
        })
    }

    const handleFetchDataset = (id) => {
      datasetsManager
        .get(Number(id))
        .then((resData) => {
          this.currentDataset = DatasetJSONDecoder.parse(resData)
          this.currentParams = (this.currentDataset.proxy?.ids ?? []).map(
            (id, i) => {
              return {
                id,
                name: this.currentDataset.proxy.names[i],
              }
            },
          )
          // console.log(
          //   'proxy level:',
          //   this.currentDataset.proxy?.level,
          //   typeof this.currentDataset.proxy?.level,
          // )
          this.setData(this.currentDataset)
          this.slaveArea.schemeArea.table.params = this.currentParams
          this.slaveArea.schemeArea.chart.setData([], [], [])
          this.slaveArea.setPage(this.currentDataset.proxy.page)

          if (this.currentDataset.proxy.ids.length) {
            // this.currentDataset.proxy.level = HistoryLevels.LONG // 2
            // this.currentDataset.proxy.page = 0
            // this.currentDataset.proxy.sort = null

            console.log('ledger proxy:', this.currentDataset.proxy)

            ladgerManager
              .crossAvgValues(this.currentDataset.proxy)
              .then((resData) => {
                // console.log(
                //   'ledger response times:',
                //   resData.map(({ time }) => time),
                // )
                resData.reverse(
                  (a, b) =>
                    new Date(a.time).getTime() - new Date(b.time).getTime(),
                )

                this.tableData = resData.map((row, i, arr) => {
                  const time = new Date(row.time).getTime()
                  const values = this.currentDataset.proxy.ids.map(
                    (id) => row[id] ?? '-',
                  )
                  return [time, ...values]
                })
                this.slaveArea.schemeArea.table.clear()
                this.slaveArea.schemeArea.table.data = this.tableData
                this.slaveArea.schemeArea.chart.setData(
                  this.tableData,
                  this.currentParams.map(({ name }) => name),
                )
              })
              .catch((err) => {
                console.error(err)
              })
              .finally(() => {
                this.slaveArea.schemeArea.table.element.firstChild.hideLoading()
              })
          }

          this.show()
          if (this.currentDataset.proxy.ids.length)
            this.slaveArea.schemeArea.table.element.firstChild.showLoading()
        })
        .catch(console.error)
    }

    const handleCreateDataset = (parent) => {
      let _win = windowManager.build(
        GRes.Archives.create.caption[Preferences.G_LOC],
        '',
        {
          mode: 'MODAL',
          width: '500px',
          height: '400px',
        },
      )
      const form = new UIArchiveCreateProfileForm()
      form.setDataForm({ parent })
      form.on('update', (data) => {
        let newDataset = new Dataset()
        console.log(data.parent)
        newDataset.parent = Number(data.parent)
        newDataset.name = data.name
        newDataset.description = data.description
        newDataset.unit = this.currentUser.unit
        newDataset.author = this.currentUser.uId

        let proxy = new DatasetProxy()
        proxy.ids = []
        proxy.level = HistoryLevels.CURRENT
        proxy.aggregate = AggregateTypes.AVG
        proxy.frequency = 0.5
        proxy.sort = null
        proxy.page = 0
        proxy.offset = 100
        let currentDate = new Date()
        proxy.dateFinish = formatDate(currentDate)
        currentDate.setHours(currentDate.getHours() - 6)
        proxy.dateStart = formatDate(currentDate)
        newDataset.proxy = proxy
        console.log(proxy)
        console.log('enc', DatasetJSONEncoder.attributes(newDataset))
        datasetsManager
          .create(DatasetJSONEncoder.attributes(newDataset))
          .then((resData) => {
            if (resData?.insertId) {
              newDataset.id = e.responseData.insertId
              UIToast.show(
                'Create new dataset is Success! id = ' + newDataset.id,
                UIToast.LONG,
                UIToast.POSITION_CENTER,
              )
            }
          })
          .catch(console.error)
          .finally(() => {
            this.init()
            _win.close()
          })
      })
      _win.setContent(form.element)
    }

    const handleEditDataset = (cell, item) => {
      let _win = windowManager.build(
        GRes.Schemes.profile.caption[Preferences.G_LOC],
        '',
        {
          mode: 'MODAL',
          width: '600px',
          height: '300px',
        },
      )
      const form = new UIArchiveProfileForm()
      form.setDataForm(item)
      form.on('update', (data) => {
        datasetsManager
          .update(item.id, data)
          .then(() => {
            cell.setName(data.name)
            cell.setDescription(data.description)
            this.init()
          })
          .catch(console.error)
          .finally(() => {
            _win.close()
          })
      })
      _win.setContent(form.element)
    }

    const handleRemoveDataset = (dataset) => {
      new UIAlertController(
        GRes.Archives.remove.caption[Preferences.G_LOC],
        GRes.Archives.remove.body[Preferences.G_LOC].replace(
          '%s',
          dataset.name,
        ) + '\n',
        2,
        (answ) => {
          if (answ) {
            console.log(dataset.id)
            datasetsManager
              .remove(dataset.id)
              .then(() => {
                if (dataset.id === this.currentDataset.id) {
                  this.hide()
                  this.clear()
                }
                this.init()
              })
              .catch(console.error)
          }
        },
      )
    }

    const pickProxyParameter = (cb) => {
      let win = windowManager.build(`Parameters Picker`, null, {
        mode: 'FULL',
        width: '800px',
      })
      let picker = new UIParametersPicker()
      picker.on('reload', (e) => {
        let filter = new IEquipmentsFilter({ unit: 1 })
        picker.configDetail(null)

        equipmentsManager.find(filter, (res) => {
          if (res?.error || !res.responseData) {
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
        if (this.currentParams.find(({ id }) => id === e.parameterId)) {
          new UIAlertController(
            { ru: 'Параметр уже есть', en: 'Parameter already exists' }[
              Preferences.G_LOC
            ],
            {
              ru: `Параметр ${e.parameter} уже есть в таблице`,
              en: `parameter ${e.parameter} is already in the table`,
            }[Preferences.G_LOC],
            0,
          )
        } else {
          cb(e)
          win.close()
        }
      })

      win.setContent(picker.element)
      picker.reload()
    }

    const delegate = new UI_AnalyticsDelegate({
      onFetchAll: handleFetchAll.bind(this),
      onFetchDataset: handleFetchDataset.bind(this),
      onCreateDataset: handleCreateDataset.bind(this),
      onEditDataset: handleEditDataset.bind(this),
      onRemoveDataset: handleRemoveDataset.bind(this),
    })

    const saveProxy = (page) => {
      const proxy = Object.assign(new DatasetProxy(), this.currentDataset.proxy)
      proxy.ids = this.currentParams.map(({ id }) => id)
      proxy.names = this.currentParams.map(({ name }) => name)
      proxy.level =
        typeof this.currentDataset.proxy.level === 'number'
          ? this.currentDataset.proxy.level
          : HistoryLevels.value(this.currentDataset.proxy.level)
      proxy.page = page ?? this.currentDataset.proxy.page
      // proxy.sort = "ASC"
      // proxy.sort = ['`time` ASC']
      datasetsManager
        .update(this.currentDataset.id, {
          proxy: DatasetProxyJSONEncoder.stringify(proxy),
        })
        .then(() => {
          this.slaveArea.schemeArea.table.clear()
          handleFetchDataset(this.currentDataset.id)
        })
        .catch(console.error)
    }

    const onAddCol = (order) => {
      pickProxyParameter((parameter) => {
        for (let i = this.currentParams.length - 1; i >= order; i--) {
          this.currentParams[i + 1] = this.currentParams[i]
        }
        this.currentParams[order] = {
          id: parameter.parameterId,
          name: parameter.parameter,
        }
        saveProxy()
      })
    }

    const onChangeCol = (order) => {
      pickProxyParameter((parameter) => {
        this.currentParams[order - 1] = {
          id: parameter.parameterId,
          name: parameter.parameter,
        }
        saveProxy()
      })
    }

    const onDeleteCol = (order) => {
      for (let i = order - 1; i < this.currentParams.length - 1; i++) {
        this.currentParams[i] = this.currentParams[i + 1]
      }
      this.currentParams.length = this.currentParams.length - 1
      saveProxy()
    }

    const handleExport = () => {
      const data = []
      data.push(['time', ...this.currentParams.map(({ name }) => name)])
      for (let i = 0; i < this.tableData.length; i++) {
        data[i + 1] = [new Date(this.tableData[i][0])]
        data[i + 1][0].setMilliseconds(0)
        data[i + 1].push(...this.tableData[i].slice(1))
      }
      const ws = XLSX.utils.aoa_to_sheet(data, { dense: true })
      for (let i = 0; i < data.length - 1; i++) {
        ws['!data'][i + 1][0].z = 'yyyy-mm-dd hh:mm:ss'
      }

      const wb = XLSX.utils.book_new(ws)
      XLSX.writeFile(wb, `${this.currentDataset.name}.xlsx`)
    }

    const handleAcceptFilter = (from, to, level) => {
      const proxy = Object.assign(new DatasetProxy(), this.currentDataset.proxy)
      proxy.dateStart = formatDate(from)
      proxy.dateFinish = formatDate(to)
      proxy.level = level
      datasetsManager
        .update(this.currentDataset.id, {
          proxy: DatasetProxyJSONEncoder.stringify(proxy),
        })
        .then(() => {
          this.slaveArea.schemeArea.table.clear()
          handleFetchDataset(this.currentDataset.id)
        })
        .catch(console.error)
    }

    const handleNextPage = () => {
      saveProxy(this.currentDataset.proxy.page + 1)
    }

    const handlePrevPage = () => {
      saveProxy(this.currentDataset.proxy.page - 1)
    }

    bound.dataSets.setDelegate(delegate)
    bound.UI_DialogClear = new ElementClearForm()
    bound.slaveArea = new UIArchiveDetailView({
      onExport: handleExport,
      onAcceptFilter: handleAcceptFilter,
      onNextPage: handleNextPage,
      onPrevPage: handlePrevPage,
    })
    bound.slaveArea.schemeArea.table.onAddCol = onAddCol
    bound.slaveArea.schemeArea.table.onChangeCol = onChangeCol
    bound.slaveArea.schemeArea.table.onDeleteCol = onDeleteCol
    bound.archiveTopMenu = bound.slaveArea.UI_ObjectAreaTopMenu
    bound.schemeArea = bound.slaveArea.schemeArea
    bound.UI_ObjectRightPanel = new UIArchiveSettings()

    bound.dataSets.on('reset', function (e) {
      bound.hide()
    })
    bound.dataSets.on('select', function (e) {
      bound.show()
    })

    bound.slaveArea.UI_ObjectAreaTopMenu.on('toggle', () => {
      let show = !pref.getLocalPreference('dialogRightProfileShow')
      pref.setLocalPreference('dialogRightProfileShow', show)
      if (show) bound.rightShow()
      else bound.rightHide()
    })

    bound.element = ElementTab(
      bound.dataSets,
      bound.slaveArea,
      bound.UI_ObjectRightPanel,
      bound.UI_DialogClear,
    )
    bound.rightHide = function () {
      this.element.rightHide()
    }
    bound.rightShow = function () {
      this.element.rightShow()
    }
    bound.rightToggle = function () {
      this.element.rightToggle()
    }
    bound.hide = function () {
      this.element.hide()
      this.slaveArea.schemeArea.table.element.firstChild.hideLoading()
    }
    bound.show = function () {
      let dialogRightProfileShow = pref.getLocalPreference(
        'dialogRightProfileShow',
      )
      this.element.show(dialogRightProfileShow)
    }
    bound.setData = function (data) {
      this.UI_ObjectRightPanel.setData(data)
      this.slaveArea.setData(data)
    }
    bound.configureReduce = function (data) {}
    bound.blocked = function () {
      this.slaveArea.disabled()
    }
    bound.unblocked = function () {
      this.slaveArea.enabled()
    }
    bound.clear = function () {
      this.dataSets.clear()
      this.setData({})
      this.element.hide()
      this.slaveArea.schemeArea.chart.setData([], [], [])
    }
    function ElementTab(_list, _area, _form, _clear) {
      let UI_Element_Bound = document.createElement('div')
      UI_Element_Bound.classList.add('tab__content-item')

      let pContentDialog = document.createElement('div')
      pContentDialog.classList.add('grv-watch__content-main')

      let pContentCentr = document.createElement('div')
      pContentCentr.classList.add('content__center')

      let pContentRight = document.createElement('div')
      pContentRight.classList.add('content__right')

      function initResizeWidth(e) {
        e.preventDefault()
        window.addEventListener('mousemove', resizeWidth, false)
        window.addEventListener('mouseup', stopResizeWidth, false)
      }

      function resizeWidth(e) {
        const x = e.clientX - 55
        if (x > pContentRight.parentElement.offsetWidth * 0.85) return
        if (x < pContentRight.parentElement.offsetWidth * 0.6) return
        const dx = pContentCentr.offsetLeft + pContentCentr.offsetWidth - x
        pContentCentr.style.width = pContentCentr.offsetWidth - dx + 'px'
        pContentRight.style.width = pContentRight.offsetWidth + dx + 'px'
      }

      function stopResizeWidth(e) {
        window.removeEventListener('mousemove', resizeWidth, false)
        window.removeEventListener('mouseup', stopResizeWidth, false)
      }

      const leftResizer = document.createElement('div')
      leftResizer.classList.add('left-resizer')
      leftResizer.addEventListener('mousedown', initResizeWidth, false)

      pContentRight.appendChild(leftResizer)

      pContentCentr.appendChild(_area.element)
      pContentRight.appendChild(_form.element)
      pContentDialog.appendChild(_list.element)

      let grvDialogContentMain = UI_Element_Bound.appendChild(pContentDialog)
      grvDialogContentMain.appendChild(pContentCentr)
      grvDialogContentMain.appendChild(pContentRight)
      let pContentClear = grvDialogContentMain.appendChild(_clear)

      UI_Element_Bound.hide = function () {
        pContentClear.classList.add('__enable')
        pContentCentr.classList.remove('__enable')
        pContentRight.classList.remove('__enable')
      }
      UI_Element_Bound.show = function (dialogRightProfileShow) {
        pContentClear.classList.remove('__enable')
        pContentCentr.classList.add('__enable')
        if (dialogRightProfileShow) {
          pContentRight.classList.add('__enable')
        } else {
          pContentCentr.style.width = 'calc(100% - 265px)'
          pContentRight.classList.remove('__enable')
        }
      }
      UI_Element_Bound.rightToggle = function () {
        if (pContentRight.classList.contains('__enable')) {
          UI_Element_Bound.rightHide()
        } else {
          UI_Element_Bound.rightShow()
        }
      }
      UI_Element_Bound.rightHide = function () {
        pContentCentr.style.width =
          pContentCentr.offsetWidth + pContentRight.offsetWidth + 'px'
        pContentRight.classList.remove('__enable')
      }
      UI_Element_Bound.rightShow = function () {
        pContentRight.classList.add('__enable')
        pContentCentr.style.width =
          pContentCentr.offsetWidth - pContentRight.offsetWidth + 'px'
      }

      UI_Element_Bound.hide()

      return UI_Element_Bound
    }
    function ElementClearForm() {
      //createDialogClearForm
      let UI_Element_Bound = document.createElement('div')

      let wrap = document.createElement('div')
      wrap.classList.add('objects-box-empty-iage--wrap')
      let clearTextP = document.createElement('p')
      clearTextP.innerHTML = {
        ru: 'Аналитика',
        en: 'Analytics',
      }[Preferences.G_LOC]

      // let imgSpalsh = document.createElement('div')
      // imgSpalsh.classList.add('grv-watch__dialog-clear--image')

      UI_Element_Bound.classList.add('grv-watch__dialog-clear')
      // wrap.appendChild(imgSpalsh)
      wrap.appendChild(clearTextP)

      UI_Element_Bound.appendChild(wrap)
      return UI_Element_Bound
    }
    bound.init = function () {
      handleFetchAll()
    }
  }

  setUser(user) {
    this.currentUser = user
  }
}
