import UIUserItemView from 'Modules/usersActivity/view/UIUserItemView.js'

export default class User {
  constructor(data) {
    let User_Bound = this
    User_Bound.uId = data.uId
    User_Bound.meta = data

    User_Bound.element = {}

    User_Bound.setData = function (_data) {
      User_Bound.meta = Object.assign(User_Bound.meta, _data)
      if (User_Bound.element instanceof UIUserItemView)
        User_Bound.element.setData(User_Bound.meta)
    }
    User_Bound.setState = function (state) {
      User_Bound.setData({ fresh: state })
    }
  }
  get avatar() {
    let _bound = this
    return _bound.meta.avatar
  }
  get unit() {
    let _bound = this
    return _bound.meta.unit
  }
  update(data, callback) {
    let _bound = this
    var cData = {
      action: 'update_user',
      data: JSON.stringify({ id: this.uId, attr: data }),
    }
    ajwsx.query(cData, function (outData) {
      if (outData.state) _bound.setData(data)
      if (typeof callback === 'function') callback(outData)
    })
  }
  password(password, callback) {
    let _bound = this
    var cData = {
      action: 'update_password',
      data: JSON.stringify({ id: this.uId, password: password }),
    }
    ajwsx.query(cData, function (outData) {
      if (typeof callback === 'function') callback(outData)
    })
  }
  remove(callback) {
    //Удаляем пользователя
    var cData = {
      action: 'remove_user',
      data: JSON.stringify({ id: this.uId }),
    }
    ajwsx.query(cData, function (outData) {
      if (typeof callback === 'function') callback(outData)
    })
  }
  static create(objUser, callback) {
    //Создаем нового пользователя
    var cData = {
      action: 'create_user',
      data: JSON.stringify(objUser),
    }
    ajwsx.query(cData, function (outData) {
      if (typeof callback === 'function') callback(outData)
    })
  }
  static invite(objData, callback) {
    var cData = {
      action: 'create_invite',
      data: JSON.stringify(objData),
    }
    ajwsx.query(cData, function (outData) {
      if (typeof callback === 'function') callback(outData)
    })
  }
  static accountExist(email, callback) {
    var cData = {
      action: 'account_exist',
      data: {
        email: email,
      },
    }
    ajwsx.query(cData, function (outData) {
      if (typeof callback === 'function') callback(outData)
    })
  }
  static phoneExist(phone, callback) {
    var cData = {
      action: 'phone_exist',
      data: {
        phone: phone,
      },
    }
    ajwsx.query(cData, function (outData) {
      if (typeof callback === 'function') callback(outData)
    })
  }
  get email() {
    return this.meta.email.isMail()
      ? this.meta.name + ' <' + this.meta.email + '>'
      : ''
  }
  get name() {
    return this.meta.name
  }
}
