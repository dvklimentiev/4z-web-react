import GRes from 'GRes'
import UIButton from 'UIKit/Button'
import UISwitch from 'UIKit/Switch'
import UIText from 'UIKit/Text'
import UIForm from 'UIKit/Form'
import Preferences from 'Lib/preferences'

import EventEmitter from '@/lib/dispatcher/EventEmitter.js'

export default class UIEventsFilterForm {
  constructor() {
    let _bound = this
    let _events = new EventEmitter()

    _bound.on = (event, listener) => {
      _events.on(event, listener)
    }
    _bound.once = (event, listener) => {
      _events.once(event, listener)
    }
    _bound.emit = (event, listener) => {
      _events.emit(event, listener)
    }

    _bound.element = document.createElement('form')
    _bound.element.classList.add('filter-form')
    _bound.element.setAttribute('action', 'javascript:void(0);')

    let selLevel = new UISwitch.Select({ name: 'level' })
    _bound.element.appendChild(selLevel)
    selLevel.setData(GRes.EventsLog.filter.level.values)
    selLevel.setValue(GRes.EventsLog.filter.level.default_value)
    selLevel.reset = function (e) {
      this.setValue(GRes.EventsLog.filter.level.default_value)
    }

    let selType = new UISwitch.Select({ name: 'type' })
    _bound.element.appendChild(selType)
    selType.setData(GRes.EventsLog.filter.type.values)
    selType.setValue(GRes.EventsLog.filter.type.default_value)
    selType.reset = function (e) {
      this.setValue(GRes.EventsLog.filter.type.default_value)
    }

    let _selPeriod = new UISwitch.Select({ name: 'period' })
    _bound.element.appendChild(_selPeriod)
    _selPeriod.setData(GRes.EventsLog.filter.period.values)
    _selPeriod.setValue(GRes.EventsLog.filter.period.default_value)
    _selPeriod.reset = function (e) {
      this.setValue(GRes.EventsLog.filter.period.default_value)
    }

    _bound.fset01 = UIForm.fieldset()

    _bound.fset01.classList.add('gwf_datepicker-input')
    _bound.element.appendChild(_bound.fset01)

    let _inpDateStart = UIText.editText({ name: 'dateStart' })
    _bound.fset01.appendChild(_inpDateStart)
    _inpDateStart.classList.add('date-picker')
    _inpDateStart.setAttribute('readonly', 'readonly')
    _inpDateStart.addEventListener('click', (e) => {
      let datePicker = new UI_DatePicker(_inpDateStart.value)
      datePicker.target = _inpDateStart
      document.body.appendChild(datePicker.element)
    })

    let _inpDateFinish = UIText.editText({ name: 'dateFinish' })
    _bound.fset01.appendChild(_inpDateFinish)
    _inpDateFinish.classList.add('date-picker')
    _inpDateFinish.setAttribute('readonly', 'readonly')
    _inpDateFinish.addEventListener('click', (e) => {
      let datePicker = new UI_DatePicker(_inpDateFinish.value)
      datePicker.target = _inpDateFinish
      document.body.appendChild(datePicker.element)
    })

    selLevel.addEventListener('change', _handleChange.bind(selLevel))
    _selPeriod.addEventListener('change', _handleChangePeriod.bind(_selPeriod))
    selType.addEventListener('change', _handleChange.bind(selType))

    let btnApply = UIButton.Ok({ name: 'btnApply', caption: GRes.Button.Apply[Preferences.G_LOC] })
    btnApply.classList.add('__form-filter')
    _bound.fset01.appendChild(btnApply)
    btnApply.onclick = function (e) {
      _bound.submit()
    }

    let _fclear = UIButton.Delete({ name: 'fReset' })
    _bound.element.appendChild(_fclear)
    _fclear.classList.add('clear--form-filter')
    _fclear.setCaption(GRes.EventsLog.filter.clear.name[Preferences.G_LOC])

    _fclear.onclick = function (e) {
      _bound.clear()
      _bound._init()
      _bound.submit()
      this.hide()
    }

    _fclear.show = function () {
      _fclear.classList.add('__active')
    }

    _fclear.hide = function () {
      _fclear.classList.remove('__active')
    }

    function _handleChange(e) {
      activateClearButton(true)
      _bound.submit()
    }
    function _handleChangePeriod(e) {
      activateClearButton(true)
      let _period = _bound.element.elements.period.value
      if (typeof _period !== 'string') _period = 'all'
      if (_period == 'custom') {
        if (_inpDateStart.value == '' || _inpDateFinish.value) {
          _inpDateStart.value = GDate.getStartYear(new Date()).toLocaleString('ru', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          })
          _inpDateFinish.value = GDate.getFinishDay(new Date()).toLocaleString('ru', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          })
        }
        _bound.fset01.show()
        return
      }
      _bound.fset01.hide()
      _bound.submit()
    }
    function activateClearButton(e) {
      if (e) _fclear.show()
      else _fclear.hide()
    }
    _bound._init()
  }
  submit(e) {
    let _bound = this,
      _filter = {}
    let _data = UIForm.toObject(_bound.element)
    let _period = _bound.getPeriod(_data.period)
    _filter = Object.assign(_filter, _period)
    _filter.level = _data.level
    _filter.type = _data.type
    _bound.emit('submit', _filter)
  }
  set data(data) {
    //let _bound = this
  }
  clear() {
    try {
      let _bound = this
      _bound.element.elements.level.reset()
      _bound.element.elements.period.reset()
      _bound.element.elements.type.reset()
    } catch (err) {
      console.error(err)
    }
  }
  getPeriod(val) {
    let _bound = this
    let _result = {
      dateStart: null,
      dateFinish: null,
    }
    switch (val) {
      case 'all':
        _result.dateStart = null
        _result.dateFinish = null
        break
      case 'custom':
        let _dStart = _bound.element.elements.dateStart.value.toDate()
        let _dFinish = _bound.element.elements.dateFinish.value.toDate()
        if (_dStart instanceof Date && _dFinish instanceof Date) {
          if (_dStart > _dFinish) {
            let _d = _dStart
            _dStart = _dFinish
            _dFinish = _d
            _bound.element.elements.dateStart.value = _dStart.toLocaleString('ru', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
            })
            _bound.element.elements.dateFinish.value = _dFinish.toLocaleString('ru', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
            })
          }
          _result.dateStart = GDate.getStartDay(_dStart).toMySQLFormat()
          _result.dateFinish = GDate.getFinishDay(_dFinish).toMySQLFormat()
        }
        break
      case 'day':
        _result.dateStart = GDate.getStartDay(new Date()).toMySQLFormat()
        _result.dateFinish = GDate.getFinishDay(new Date()).toMySQLFormat()
        break
      case 'week':
        _result.dateStart = GDate.getStartWeek(new Date()).toMySQLFormat()
        _result.dateFinish = GDate.getFinishDay(new Date()).toMySQLFormat()
        break
      case 'month':
        _result.dateStart = GDate.getStartMonth(new Date()).toMySQLFormat()
        _result.dateFinish = GDate.getFinishDay(new Date()).toMySQLFormat()
        break
      case 'year':
        _result.dateStart = GDate.getStartYear(new Date()).toMySQLFormat()
        _result.dateFinish = GDate.getFinishDay(new Date()).toMySQLFormat()
        break
    }
    return _result
  }

  setFilterModels(val) {}
  _init() {
    let _bound = this
    _bound.fset01.hide()
  }
}
