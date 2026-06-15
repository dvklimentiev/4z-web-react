import Device from '../device/Device.js';
import CurrentUser from '../auth/CurrentUser.js';
import User from '../auth/User.js';
import Visitor from '../visitor/Visitor.js';
import PlatformEndpoint from '../networkLayer/platformEndpoint/index.js';
import Preferences from 'Lib/preferences'

export class Unit {
  constructor(data) {
    this.meta = null;

    if (data instanceof Object) this.setData(data);
    Object.seal(this);
  }
  setData(_data) {
    this.meta = this.meta ? Object.assign(this.meta, _data) : _data;
  }
  get id() {
    return this.meta.id;
  }
  clear() {
    this.meta = null;
  }
}

export default class Application {
  constructor(ajwsx) {
    let bound = this;

    let isLogin = false;

    bound.ajwsx = ajwsx;
    bound.sessionId = null;
    bound.unit = new Unit();
    bound.user = {};
    bound.license = {};
    bound.scheme = null
    bound.Visitors = {};
    bound.Dialogs = {};
    bound.Users = {};
    bound.Lines = {};
    bound.device = new Device();

    bound.setCurrentUser = function (_user) {
      let bound = this;
      if (_user instanceof CurrentUser) bound.user = _user;
      isLogin = true;
    };
    bound.setCurrentLicense = function (_lic) {
      let bound = this;
      if (typeof _lic === 'object') bound.license = _lic;
    };
    bound.getCurrentLicense = function () {
      let bound = this;
      return typeof license === 'object' ? bound.license : {};
    };
    bound.isVersionProf = function () {
      let bound = this;
      return typeof bound.license === 'object' && bound.license.isFull;
    };
    bound.updateCurrentUser = function (data) {
      let bound = this;
      if (bound.user instanceof CurrentUser) Object.assign(bound.user.meta, data);
    };
    bound.isLogin = function () {
      return isLogin;
    };
    bound.isCurrentAdmin = function () {
      let bound = this;
      return bound.user instanceof CurrentUser ? bound.user.getAdmin() : false;
    };
    bound.getCurrentUser = function () {
      let bound = this;
      return bound.user instanceof CurrentUser ? bound.user : {};
    };
    bound.getCurrentUserId = function () {
      let bound = this;
      return bound.user instanceof CurrentUser ? bound.user.uId : null;
    };
    bound.getUser = function (uId) {
      return this.Users[uId] instanceof User ? this.Users[uId] : null;
    };
    bound.userName = function () {
      let bound = this;
      return bound.user instanceof CurrentUser ? bound.user.meta.name : '';
    };
    bound.unitId = function () {
      let bound = this;
      return bound.unit instanceof Unit ? bound.unit.meta.id : null;
    };
    bound.setCurrentUnit = function (_unit) {
      let bound = this;
      if (_unit instanceof Unit) bound.unit = _unit;
    };
    bound.getCurrentUnit = function (_unit) {
      let bound = this;
      return bound.unit instanceof Unit ? bound.unit : {};
    };
    bound.clearUser = function (user) {
      let bound = this;
      bound.user = {};
      isLogin = false;
    };
    bound.logout = function (callback) {
      let bound = this;
      if (bound.user instanceof CurrentUser) {
        bound.user.logout();
        if (typeof callback == 'function') callback({ login: bound.user.getMail(), isLogin: false });
      }
    };
    bound.clearData = function () {
      return;
      isLogin = false;
      user = {};
      unit.clear();

      bound.sessionId = null;
      bound.scheme = null;
      bound.Visitors = {};
      bound.Dialogs = {};
      bound.Users = {};
      bound.Lines = {};
      bound.device = new Device();
    };
  }
  get wuid() {
    let unit = this.getCurrentUnit();
    return 'id' in unit ? unit.id : null;
  }
  get userId() {
    return this.getCurrentUserId();
  }
  get deviceToken() {
    let bound = this;
    return bound.device instanceof Device ? bound.device.token : null;
  }
  get platformEndpoint() {
    let bound = this;
    return new PlatformEndpoint(bound.deviceToken);
  }
  sendCommand(cmd, callback) {
    let cData = { sensorid: 1, parameterid: null, value: null, timeout: 1 };
    switch (cmd) {
      case 'QFOn':
        cData.parameterid = 29;
        cData.value = 1;
        break;
      case 'QFOff':
        cData.parameterid = 30;
        cData.value = 1;
        break;
      case 'VNOn':
        cData.parameterid = 31;
        cData.value = 1;
        break;
      case 'VNOff':
        cData.parameterid = 32;
        cData.value = 1;
        break;
      case 'ZNOn':
        cData.parameterid = 33;
        cData.value = 1;
        break;
      case 'ZNOff':
        cData.parameterid = 35;
        cData.value = 1;
        break;
    }
    this.ajwsx.query('user.event.send', cData, function (outData) {
      if (typeof callback === 'function') callback(outData);
    })
  }
  getVisitor(vId, callback) {
    let vItm = this.Visitors[vId] instanceof Visitor ? this.Visitors[vId] : null;
    if (typeof callback === 'function') callback(vItm);
    return vItm;
  }
  goneVisitor(data, callback) {
    let vItm = this.Visitors[data.vId];
    if (vItm instanceof Visitor) {
      if (data.session) {
        vItm.setTabOffline(data.session);
      } else {
        vItm.setAllTabsClose();
      }
      let _visitorClose = vItm.isAllTabsClose();
      if (typeof callback === 'function') callback(vItm, _visitorClose);
    }
  }
  removeVisitor(vId, callback) {
    if (this.Visitors[vId] instanceof Visitor) {
      if (this.Visitors[vId].element instanceof HTMLElement) this.Visitors[vId].element.delete();
      delete this.Visitors[vId];
      if (typeof callback === 'function') callback(vId);
    }
  }
  setVisitor(visitor, callback) {
    let iVisitor;
    if (!visitor.name) visitor.name = GRes.Visitor.item.default[Preferences.G_LOC] + '_' + visitor.vId;
    if (!visitor.chanel) visitor.chanel = this.Lines[visitor.parentId] ? this.Lines[visitor.parentId].name : '-';

    if (this.Visitors[visitor.vId] instanceof Visitor) {
      iVisitor = this.Visitors[visitor.vId];
      iVisitor.setData(visitor);
      if (callback && typeof callback.onreload === 'function') callback.onreload(iVisitor);
    } else {
      iVisitor = new Visitor(visitor);
      this.Visitors[visitor.vId] = iVisitor;
      if (callback && typeof callback.oncreate === 'function') callback.oncreate(iVisitor);
    }
    return iVisitor;
  }
  numVisitors(callback) {
    let _boundObj = this.Visitors;
    let _count = 0;
    Object.keys(_boundObj).forEach(function (id) {
      if (!_boundObj[id].isAllTabsClose() && !_boundObj[id].hasOwner()) _count++;
    });
    if (typeof callback === 'function') callback(_count);
    return _count;
  }
  setCurrentScheme(obj) {
    this.scheme = obj ? obj : null;
  }
  getCurrentScheme() {
    return this.scheme ? this.scheme : null;
  }
  clearCurrentScheme() {
    this.scheme = null;
  }
  isCurrentDialog() {
    return true;
  }
  getUser(id, callback) {
    let _user = this.Users[id] instanceof User ? this.Users[id] : null;
    if (typeof callback === 'function') callback(_user);
    return _user;
  }
  getUserAvatar(id, callback) {
    let _user = this.getUser(id);
    return _user instanceof User ? _user.avatar : null;
  }
  setUser(data, oncreate) {
    let _user;
    if (this.Users[data.uId] instanceof User) {
      _user = this.Users[data.uId];
    } else {
      _user = new User(data);
      this.Users[_user.uId] = _user;
      if (typeof oncreate === 'function') oncreate(_user);
    }
    return _user;
  }
  removeUser(user) {
    if (user.element) user.element.remove();
    delete this.Users[user.uId];
  }
  numUsers(callback) {
    let users = this.Users;
    let _tMsgCount = -1;
    Object.keys(users).forEach(function (id) {
      _tMsgCount += users[id].meta.fresh ? 1 : 0;
    });
    if (typeof callback === 'function') callback(_tMsgCount);
    return _tMsgCount;
  }
  getGeoLocation(IPv4) {
    var cData = {
      action: 'get_geoposition',
      data: { IPv4: IPv4 },
    };
    return this.ajwsx.request(cData);
  }
  hold(state, callback) {
    if (state === undefined) state = false;
    var cData = {
      stateApplication: state,
    };

    this.ajwsx.query('user.holdConnection', cData, function (outData) {
      if (typeof callback === 'function') callback(outData);
    });
  }
  get assignedLines() {
    return Object.keys(this.Lines).reduce((_res, id) => {
      let _line = this.Lines[id];
      if (~_line.assign.indexOf(this.getCurrentUserId())) _res[id] = _line;
      return _res;
    }, {});
  }
  restoreInstanceState() {
    let bound = this;

    return new Promise((resolve, reject) => {
      if (!(bound.sessionId && bound.userId && bound.unitId)) reject(null);

      let request = {
        wuid: bound.wuid,
        userId: bound.userId,
        accessToken: bound.sessionId,
      };
      var cData = {
        action: 'retrieveConnection',
        data: request,
      };
      this.ajwsx.query(cData, (outData) => {
        if (outData && outData.state) resolve(outData);
        else reject(null);
      });
    });
  }
}
