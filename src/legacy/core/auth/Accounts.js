import { Base64 } from "@/helpers/utils/index.js"
import GRes from 'GRes'

export class AccountItem {
  constructor(data) {
    this.login = typeof data.login == "string" ? data.login : null
    this.password = typeof data.password == "string" ? data.password : null
    this.name = typeof data.name == "string" ? data.name : null
    this.avatar = typeof data.avatar == "string" ? data.avatar : null
    this.isLogin = typeof data.isLogin == "boolean" ? data.isLogin : null
    this.time = typeof data.time == "number" ? data.time : null
    Object.seal(this)
  }
  update(data) {
    if (typeof data.login == "string" && data.login != "") this.login = data.login
    if (typeof data.password == "string" && data.password != "") this.password = data.password
    if (typeof data.name == "string" && data.name != "") this.name = data.name
    if (typeof data.avatar == "string" && data.avatar != "") this.avatar = data.avatar
    if (typeof data.isLogin == "boolean") this.isLogin = data.isLogin
    if (typeof data.time == "number") this.time = data.time
  }
}

export default class Accounts {
  constructor() {
    this.login = false
  }
  list() {
    return this.getSortList()
  }
  last() {
    let list = this.getSortList()
    if (list instanceof Array && list.length) return list[0]
    else return null
  }
  delete(id) {
    let _list = this.getList()
    if (_list[id]) delete _list[id]
    this.setList(_list)
    return _list
  }
  add(data) {
    if (!(data instanceof AccountItem)) return null
    let list = this.getList()
    if (!(list[data.login] instanceof AccountItem)) {
      list[data.login] = data
    } else {
      list[data.login].update(data)
    }
    this.setList(list)
    return list
  }
  update(data) {
    if (!(data instanceof Object && data.login)) return null
    let list = this.getList()
    if (list[data.login] instanceof AccountItem) {
      list[data.login].update(data)
    } else if (list[data.login]) {
      //delete list[data.login]
    }
    this.setList(list)
    return list
  }
  setList(list) {
    localStorage.setItem(GRes.G.user_local_accounts_list, Base64.encode(JSON.stringify(list)))
  }
  getList() {
    let accountsData = Base64.decode(localStorage.getItem(GRes.G.user_local_accounts_list))
    let list = accountsData ? JSON.parse(accountsData) : {}
    Object.keys(list).map(id => { list[id] = new AccountItem(list[id]) })
    return list
  }
  getSortList() {
    let _list
    _list = Base64.decode(localStorage.getItem(GRes.G.user_local_accounts_list))
    _list = _list ? JSON.parse(_list) : {}
    let outData = []
    Object.keys(_list)
      .sort(function (a, b) { return (_list[b].time ? _list[b].time : 0) - (_list[a].time ? _list[a].time : 0); })
      .forEach(_id => {
        outData.push(new AccountItem(_list[_id]))
      })
    return outData
  }
}