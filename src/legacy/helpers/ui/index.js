'use strict'

import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import GRes from 'GRes'
import Preferences from 'Lib/preferences'

const DEFAULT_DOWNLOAD_TIMEOUT = 60000

export const GDate = {
  getTime: function (cDate) {
    if (!cDate) return
    return ('0' + cDate.getHours()).slice(-2) + ':' + ('0' + cDate.getMinutes()).slice(-2)
  },
  getTimeAndDayMount: function (cDate) {
    var formatter = new Intl.DateTimeFormat('ru', {
      hour: 'numeric',
      minute: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    return formatter.format(cDate)
  },
  getDayMount: function (cDate) {
    var formatter = new Intl.DateTimeFormat('ru', {
      month: 'long',
      day: 'numeric',
    })
    return formatter.format(cDate)
  },
  format: function (cDate) {
    var formatter = new Intl.DateTimeFormat('ru', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    })
    return formatter.format(cDate)
  },
  formatFull: function (cDate) {
    if (!(cDate instanceof Date)) return '-'
    var formatter = new Intl.DateTimeFormat('ru', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    })
    return formatter.format(cDate)
  },
  formatDateTime: function (cDate) {
    var formatter = new Intl.DateTimeFormat('ru', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    })
    return formatter.format(cDate)
  },
  formatMySQLPeriod: function (period) {
    let dT = period.split(':')
    let res =
      dT[0] +
      ' ' +
      GRes.Units.hour[Preferences.G_LOC] +
      ' ' +
      dT[1] +
      ' ' +
      GRes.Units.min[Preferences.G_LOC] +
      ' ' +
      dT[2] +
      ' ' +
      GRes.Units.sec[Preferences.G_LOC]
    return res
  },
  getPeriod: function (time) {
    let dT = parseInt(this.diff(time) / 1000)

    let res =
      ('0' + parseInt(dT / (60 * 60))).slice(-2) +
      ' ' +
      GRes.Units.hour[Preferences.G_LOC] +
      ' ' +
      ('0' + parseInt((dT % (60 * 60)) / 60)).slice(-2) +
      ' ' +
      GRes.Units.min[Preferences.G_LOC]; // + " " + ":" + ('0'+dT.getUTCSeconds()).slice(-2) + " " + GRes.Units.sec[Preferences.G_LOC]
    return res
  },
  getInterval: function (time1, time2) {
    let dT = new Date(this.diff(time1, time2))
    let res =
      ('0' + dT.getUTCHours()).slice(-2) +
      ' ч ' +
      ('0' + dT.getUTCMinutes()).slice(-2) +
      ' мин ' +
      ('0' + dT.getUTCSeconds()).slice(-2) +
      ' c'
    return res
  },
  formatInterval: function (str) {
    let arr = str.split(':')

    let _h = GRes.Units.hour[Preferences.G_LOC]
    let _m = GRes.Units.min[Preferences.G_LOC]
    let _s = GRes.Units.sec[Preferences.G_LOC]

    if (
      arr.length == 3 &&
      arr[0].toString() == '00' &&
      arr[1].toString() == '00' &&
      arr[2].toString().slice(0, 2) == '00'
    )
      return '-'
    else if (arr.length == 3) {
      let res =
        (arr[0] != '00' ? `${parseInt(arr[0])} ${_h}` : '') +
        ' ' +
        (arr[1] != '00' ? `${parseInt(arr[1])} ${_m}` : '') +
        ' ' +
        (arr[2] != '00' ? `${parseInt(arr[2].slice(0, 2))} ${_s}` : '')
      return res
    } else if (arr.length == 2 && arr[0] == '00' && arr[1].toString().slice(0, 2) == '00') return '-'
    else {
      let res =
        (arr[1] != '00' ? `${parseInt(arr[1])} ${_m}` : '') +
        ' ' +
        (arr[2] != '00' ? `${parseInt(arr[1].slice(0, 2))} ${_s}` : '')
      return res
    }
  },
  diff: function (T1, T2) {
    let Time1 = T1 ? new Date(T1) : new Date()
    let Time2 = T2 ? new Date(T2) : new Date()
    let Diff = Time2 - Time1
    return Diff
  },
  hmsToSecondsOnly: function (str) {
    var p = str.split(':'),
      s = 0,
      m = 1
    if (p.length > 3) return NaN
    while (p.length > 0) {
      s += m * parseInt(p.pop(), 10)
      m *= 60
    }

    return s
  },
  getSomeMonthsAgo: function (n) {
    var d = new Date(),
      _month = typeof n === 'number' && n > 0 && n < 13 ? n : 3
    return this.getStartDay(new Date(d.setMonth(d.getMonth() - _month)))
  },
  getSomeDaysAgo: function (n) {
    var date = new Date()
    return this.getStartDay(new Date(date.setDate(date.getDate() - n)))
  },
  getStartDay: function (date) {
    return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0, 0))
  },
  getFinishDay: function (date) {
    return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999))
  },
  getStartMonth: function (date) {
    return this.getStartDay(new Date(date.setDate(1)))
  },
  getFinishMonth: function (date) {
    let _tmp = new Date(date.setMonth(date.getMonth() + 1))
    return new Date(Date.UTC(_tmp.getFullYear(), _tmp.getMonth(), 1, 0, 0, -1, 0))
  },
  getStartYear: function (date) {
    return this.getStartMonth(new Date(date.setMonth(0)))
  },
  getFinishYear: function (date) {
    return this.getFinishMonth(new Date(date.setMonth(11)))
  },
  getStartWeek: function (date) {
    return this.getStartDay(new Date(date.setDate(date.getDate() - (date.getDay() ? date.getDay() - 1 : 6))))
  },
}
export const GMain = {
  setAttributes: function (node, a) {
    var keyA = Object.keys(a)
    for (var i = 0; i < keyA.length; i++) {
      if (a[keyA[i]] !== undefined && a[keyA[i]] !== null) node.setAttribute(keyA[i], a[keyA[i]])
    }
  },
  isObjectEmpty: function (obj) {
    return Object.keys(obj).length === 0 && obj.constructor === Object
  },
  uniqid: function (pr, en) {
    var pr = pr || '',
      en = en || 1,
      result
    this.seed = function (s, w) {
      s = parseInt(s, 10).toString(16)
      return w < s.length ? s.slice(s.length - w) : w > s.length ? new Array(1 + (w - s.length)).join('0') + s : s
    }
    result = pr + this.seed(parseInt(new Date().getTime() / 1000, 10), 8)

    if (typeof en === 'number' && en) {
      for (let i = 0; i < Math.min(en, 0xa); i++) {
        result += this.seed(Math.floor(Math.random(0, 0xffffff) * 0x75bcd153) + 1, 8)
      }
    }
    return result
  },
  cloneObject: function (obj, afterCallback) {
    let cloneObj = Object.assign({}, obj)
    if (typeof afterCallback === 'function') afterCallback(cloneObj)
    return cloneObj
  },
  isElement: function (obj) {
    try {
      //Using W3 DOM2 (works for FF, Opera and Chrome)
      return obj instanceof HTMLElement
    } catch (e) {
      return (
        typeof obj === 'object' &&
        obj.nodeType === 1 &&
        typeof obj.style === 'object' &&
        typeof obj.ownerDocument === 'object'
      )
    }
  },
  setCookie: function (cname, cvalue, exdays) {
    var d = new Date()
    d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000)
    var expires = 'expires=' + d.toUTCString()
    document.cookie = cname + '=' + cvalue + ';' + expires + ';path=/'
  },
  getCookie: function (cname) {
    var name = cname + '='
    var ca = document.cookie.split(';')
    for (var i = 0; i < ca.length; i++) {
      var c = ca[i]
      while (c.charAt(0) == ' ') {
        c = c.substring(1)
      }
      if (c.indexOf(name) == 0) {
        return c.substring(name.length, c.length)
      }
    }
    return ''
  },
  deleteCookie: function (name) {
    setCookie(name, '', {
      expires: -1,
    })
  },
}

var GFs = {
  imagePreview: function (meta, callback) {
    let cData = {
      action: 'image_preview',
      data: {
        code: meta.filecode,
      },
    }
    ajwsx.query(cData, function (outData) {
      let reader = new FileReader()
      reader.onload = function (event) {
        var dataUri = event.target.result
        if (typeof callback === 'function') callback(dataUri)
      }

      reader.onerror = function (event) {
        new UIAlertController('Ошибка чтения фала', 'Файл не может быть прочитан! код ' + event.target.error.code, 0)
      }

      let dataView = new Uint8Array(outData.data)
      let _blob = new Blob([dataView], { type: meta.filetype })
      reader.readAsDataURL(_blob)
    })
  },
  downloadFile: function (meta, callback) {
    //Загрузка файла с сервера
    let cData = {
      action: 'get_file',
      data: {
        code: meta.filecode,
      },
    }
    ajwsx.queryWithTimeOut(cData, DEFAULT_DOWNLOAD_TIMEOUT, function (outData) {
      //DEFAULT_DOWNLOAD_TIMEOUT
      let reader = new FileReader()
      reader.onload = function (event) {
        var dataUri = event.target.result
        if (typeof callback === 'function') callback(dataUri)
      }

      reader.onerror = function (event) {
        new UIAlertController('Ошибка чтения фала', 'Файл не может быть прочитан! код ' + event.target.error.code, 0)
      }
      if (outData !== null) {
        let dataView = new Uint8Array(outData.data)
        let _blob = new Blob([dataView], { type: meta.filetype })
        reader.readAsDataURL(_blob)
      } else {
        if (typeof callback === 'function') callback(null)
      }
    })
  },
}
var GFrame = {
  createFull: function () {
    let _iframe = document.createElement('iframe')
    _iframe.setAttribute('frameborder', '0')
    _iframe.setAttribute('allowfullscreen', 'true')
    _iframe.setAttribute('width', '100%')
    _iframe.setAttribute('height', '100%')
    return _iframe
  },
}
var GFUsers = {
  create: function (options) {
    let UI_Events = new EventEmitter()
    let _options = {
      caption: options instanceof Object && typeof options.caption === 'string' ? options.caption : '...',
      placeholder: options instanceof Object && typeof options.placeholder === 'string' ? options.placeholder : '',
      name: options instanceof Object && typeof options.name === 'string' ? options.name : '',
    }
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.on = function (event, listener) {
      UI_Events.on(event, listener)
    }
    UI_Element_Bound.on('edit', function (e) {
      if (typeof UI_Element_Bound.onedit === 'function') UI_Element_Bound.onedit(e)
    })
    UI_Element_Bound.on('change', function (e) {
      if (typeof UI_Element_Bound.onchange === 'function') UI_Element_Bound.onchange(e)
    })
    let inpUsers = UIText.inputHidden({ name: _options.name })
    let lstUsers = document.createElement('div')
    lstUsers.classList.add('gwf__field-userlist')
    lstUsers.classList.add('__editable-field')

    lstUsers._setStrValue = function (data) {
      lstUsers.clear()
      let _arrRes = []
      if (Object.keys(data).length) {
        Object.keys(data).forEach((_id) => {
          if (data[_id] instanceof User) {
            let _caption = '[' + _id + '] ' + data[_id].name
            _arrRes.push(UILink.create({ href: 'javascript:void(0);' }).setCaption(_caption).outerHTML)
          }
        })
        lstUsers.innerHTML = _arrRes.join(', ')
      } else {
        lstUsers.appendChild(UILink.create({ href: 'javascript:void(0);' }).setCaption(_options.placeholder))
      }
    }

    lstUsers.appendChild(UILink.create({ href: 'javascript:void(0);' }).setCaption(_options.placeholder))

    let btnAssign = UIButton.Ok({ caption: _options.caption })
    UI_Element_Bound.appendChild(wrapNode([lstUsers, inpUsers, btnAssign]))
    UI_Element_Bound.value = function (data) {
      if (data instanceof Object) {
        inpUsers.setText(Object.keys(data).length ? JSON.stringify(Object.keys(data)) : '')
        lstUsers._setStrValue(data)
      } else if (data === undefined) {
        return inpUsers.getText()
      }
      UI_Events.emit('change', { target: UI_Element_Bound })
    }
    lstUsers.addEventListener('click', function (e) {
      UI_Events.emit('edit', { target: UI_Element_Bound })
    })
    btnAssign.addEventListener('click', function (e) {
      UI_Events.emit('edit', { target: UI_Element_Bound })
    })
    return UI_Element_Bound
  },
}

export function GQuery(setting, data, sucess, progress) {
  if (setting.method == null) setting.method = 'POST'
  if (setting.async == null) setting.async = true
  var xhr = new XMLHttpRequest()
  if ((setting.type !== null) & (setting.type !== undefined)) xhr.responseType = setting.type
  if (xhr.timeout !== null) xhr.timeout = setting.timeout
  xhr.onload = xhr.onerror = function () {
    if (this.status == 200) {
      if (sucess != undefined) {
        switch (setting.type) {
          case 'blob':
            sucess(this.response)
            break
          default:
            sucess(this.responseText)
            break
        }
      }
      return true
    } else {
      return false
    }
  }

  if (progress != undefined || progress != null) {
    xhr.upload.onprogress = function (event) {
      progress(event)
    }
  }

  xhr.open(setting.method, setting.url, setting.async)
  var formData = new FormData()
  var keyD = Object.keys(data)
  for (var i = 0; i < keyD.length; i++) {
    formData.append(keyD[i], data[keyD[i]])
  }
  xhr.send(formData)
}

class Helpers {
  static selectAllText(node) {
    let range = new Range()
    range.selectNodeContents(node)
    document.getSelection().removeAllRanges()
    document.getSelection().addRange(range)
  }
}





