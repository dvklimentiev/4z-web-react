import History from '../history/History.js';
import { GMain } from '../../helpers/ui/index.js';
import Preferences from 'Lib/preferences'

export default class Visitor {
  constructor(data) {
    this.tabs = {};
    this.meta = {
      parentId: null,
      IPv4: null,
      chanel: null,
      closed: null,
      closetag: 0,
      comment: null,
      conversations: null,
      date: null,
      time: null,
      duration: null,
      email: null,
      freeze: 0,
      geolocation: null,
      ip: null,
      lineid: null,
      linename: null,
      linkid: null,
      mcount: 0,
      name: null,
      netstate: false,
      owner_email: null,
      owner_id: null,
      owner_name: null,
      phone: null,
      rate: -1,
      tabs: new Object(),
      tcount: 0,
      trek: 0,
      vId: 0,
      users: [],
    };

    if (data) this.setData(data);
  }
  get vId() {
    return this.meta.vId;
  }
  get linkid() {
    return this.meta.linkid;
  }
  get link() {
    return new GVLink(this.linkid);
  }
  get time() {
    return this.meta.time;
  }
  get name() {
    return this.meta.name;
  }
  get users() {
    return this.meta.users;
  }
  get data() {
    return Object.assign(this.meta, {
      IPv4: this.IPv4,
      geolocation: this.geolocation,
      tabs: this.tabs,
      netstate: !this.isAllTabsClose(),
    });
  }
  get IPv4() {
    return Object.keys(this.tabs).length ? this.tabs[Object.keys(this.tabs)[0]].IPv4 : null;
  }
  get geolocation() {
    return this.meta ? this.meta.geolocation || null : null;
  }
  set geolocation(geolocation) {
    this.meta.geolocation = geolocation;
  }
  get line() {
    return this.meta.parentId ? parseInt(this.meta.parentId) : null;
  }
  get isBlocked() {
    return this.meta.freeze == 1;
  }
  usersContain(userId) {
    return !!(this.users ? this.users.find((user) => user.uId == userId) : false);
  }
  clearUsers() {
    this.meta.users = [];
  }
  update(data, callback) {
    var cData = {
      action: data.type,
      data: {
        vId: this.meta.vId,
        linkid: this.meta.linkid,
        attr: data.attr,
      },
    };
    ajwsx.query(cData, function (outData) {
      if (typeof callback === 'function') callback(outData);
    });
  }
  blocked(callback) {
    let blocked = this.isBlocked ? 0 : 1;
    var cData = {
      action: 'visitorupdate',
      data: {
        vId: this.meta.vId,
        linkid: this.meta.linkid,
        attr: { freeze: blocked },
      },
    };
    ajwsx.query(cData, function (outData) {
      if (typeof callback === 'function') callback(outData);
    });
  }
  uptime() {
    if (!this.isBlocked && this.state && this.element instanceof HTMLElement) this.element.setUptime(this.meta.time);
  }
  setLastMessage(message) {
    this.element.setLastMessage(message);
  }
  setMessagesCount(c) {
    this.meta.mcount = c;
    if (this.element) this.element.setCountMessages(c);
  }
  incMessagesCount(c) {
    if (!c) c = 1;
    this.meta.mcount += c;
    if (this.element) this.element.setCountMessages(this.meta.mcount);
  }
  setTab(data) {
    if (data === undefined) return;
    this.tabs[data.session] = new History(data);
  }
  setTabOffline(session) {
    if (this.tabs[session] instanceof History) this.tabs[session].offline();
  }
  setTabOnline(session) {
    if (this.tabs[session] instanceof History) this.tabs[session].online();
  }
  removeTab(id) {
    delete this.tabs[id];
  }
  hasOwner() {
    return this.meta.users instanceof Array && this.meta.users.length;
  }
  isAllTabsClose() {
    let res = true;
    if (this.tabs) {
      let bound = this.tabs;
      Object.keys(bound).forEach(function (session) {
        if (bound[session].getState()) res = false;
      });
    }
    return res;
  }
  get state() {
    return !this.isAllTabsClose();
  }
  setAllTabsClose() {
    if (this.tabs) {
      let bound = this.tabs;
      Object.keys(bound).forEach(function (session) {
        bound[session].offline();
      });
    }
  }
  setElementOffline() {
    if (GMain.isElement(this.element)) this.element.setOffline();
  }
  setOffline() {
    this.setAllTabsClose();
    this.clearUsers();
    if (GMain.isElement(this.element)) this.element.setData(this.meta, this.tabs);
  }
  refresh() {
    if (GMain.isElement(this.element)) this.element.setData(this.meta, this.tabs);
  }
  setData(data) {
    data.tcount = data.tcount ? data.tcount : 1;
    data.trek = data.trek ? data.trek : 1;
    data.name =
      typeof data.name === 'string' && data.name !== ''
        ? data.name
        : GRes.Visitor.item.default[Preferences.G_LOC] + '_' + data.vId;
    //GDate.getPeriod(data.time);

    if (data.tabs && data.tabs.length) {
      for (let i = 0; i < data.tabs.length; i++) {
        this.setTab(data.tabs[i]);
      }
    }
    delete data.tabs;
    this.meta = Object.assign(this.meta, data);
    this.refresh();
  }
  metaUpdate(data, callback) {
    let __olddata = Object.assign({}, this.meta);
    this.meta = Object.assign(this.meta, data);
    this.refresh();
    if (typeof callback === 'function') callback(__olddata, data);
  }
  leave(uId) {
    let _bound = this;
    let _res = false;
    _bound.meta.users.forEach((_user, index) => {
      if (_user.uId == uId) {
        _bound.meta.users.splice(index, 1);
        _res = true;
      }
    });
    if (_res) _bound.refresh();
    return _res;
  }
  getAttribute(name) {
    var cData = {
      action: 'visitor.attr.get',
      data: {
        vId: this.meta.vId,
        name: name,
      },
    };
    return ajwsx.request(cData);
  }
}
