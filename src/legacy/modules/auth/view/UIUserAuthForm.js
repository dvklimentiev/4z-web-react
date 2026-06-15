import GRes from 'GRes'
import UILink from 'UIKit/Link'
import Accounts from 'Core/auth/Accounts.js'
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import UIAvatar from 'UIKit/Avatar'
import UIText from 'UIKit/Text'
import UITextEx from 'UIKit/TextEx'
import UIButton from 'UIKit/Button'
import { GMain } from '@/helpers/ui/index.js'
import UIForm from 'UIKit/Form'
import { wrapNode } from '@/helpers/utils/index.js'
import Preferences from 'Lib/preferences'
import { _capsLockDetect } from '@/helpers/utils/index.js'
import eyeIcon from '@/assets/img/svg/eye.svg'
import eyeCloseIcon from '@/assets/img/svg/eye-closed.svg'

export default function UIUserAuthForm(boundAccounts) {
  //createLoginForm
  let bundle = this
  let UI_Events = new EventEmitter()
  let _UI_Accounts =
    boundAccounts instanceof Accounts ? boundAccounts.list() : {}

  function __constructor() {
    bundle.on = function (event, callback) {
      UI_Events.on(event, callback)
    }
    bundle.on('select', function (e) {
      if (typeof bundle.onselect === 'function') bundle.onselect()
    })
    bundle.on('select', function (e) {
      __loginForm(e)
    })
    bundle.on('return', function (e) {
      __listForm(e)
    })
    bundle.on('login', function (e) {
      if (typeof bundle.onlogin === 'function') bundle.onlogin(e)
    })
    bundle.on('capslock', function (e) {
      /** ... */
      __changeCapsLock(e)
    })
    bundle.on('create', function (e) {
      __loginForm({ login: e })
    })
    bundle.on('other', function (e) {
      __addForm()
    })
    bundle.on('selfreg', function (e) {
      __signupForm()
    })
    bundle.on('recovery', function (e) {
      __recoveryForm()
    })
    bundle.onlogin = function (e) {}
    bundle.on('verify', function (e) {
      /** ... */
    })

    let UI_UserAccountsList = new UI_LocalUserAccountsList(_UI_Accounts)
    let UI_UserLoginForm = new UI_AccountLoginForm()
    let UI_AddUserForm = new UI_AddAccountForm()
    let UI_SelfRegForm = new UI_SignUpForm().init()
    let UI_RecoveryForm = new UI_RecoveryPasswordForm().init()

    let _main = new ElementMain()

    function __loginForm(data) {
      _main.showFooter()
      if (data.login) return _main.insert(UI_UserLoginForm).setData(data).show()
      else return __addForm()
    }
    function __addForm() {
      _main.showFooter()
      return _main.insert(UI_AddUserForm).show()
    }
    function __listForm() {
      if (UI_RecoveryForm) UI_RecoveryForm.reset()
      if (UI_RecoveryForm) UI_SelfRegForm.reset()
      _main.showFooter()
      return _main.insert(UI_UserAccountsList).show()
    }
    function __signupForm(data) {
      _main.hideFooter()
      UI_SelfRegForm.sendEvent({ type: 'set_data', data: data })

      return _main.insert(UI_SelfRegForm).show()
    }
    function __recoveryForm() {
      _main.hideFooter()
      return _main.insert(UI_RecoveryForm).show()
    }
    function __changeCapsLock(e) {
      UI_UserLoginForm.capslock(e)
    }

    if (_UI_Accounts.length) __loginForm(_UI_Accounts[0])
    else __addForm()

    bundle.element = _main
    bundle.setResponce = function (code) {
      if (GMain.isElement(UI_UserLoginForm)) {
        if (code === 200) {
          UI_UserLoginForm.setResponce(
            GRes.Auth.responce.r_200[Preferences.G_LOC],
          )
        } else if (code === 203) {
          UI_UserLoginForm.setResponce(
            GRes.Auth.responce.r_203[Preferences.G_LOC],
          )
        } else if (code === 404) {
          UI_UserLoginForm.setResponce(
            GRes.Auth.responce.r_404[Preferences.G_LOC],
          )
        } else if (code === 413) {
          UI_UserLoginForm.setResponce(
            GRes.Auth.responce.r_413[Preferences.G_LOC],
          )
        } else if (code === 501) {
          UI_UserLoginForm.setResponce(
            GRes.Auth.responce.r_501[Preferences.G_LOC],
          )
        } else {
          UI_UserLoginForm.setResponce(
            GRes.Auth.responce.r_502[Preferences.G_LOC],
          )
        }
      }
    }
    bundle.sendEvent = function (event) {
      if (!event || typeof event.type !== 'string') return
      switch (event.type) {
        case 'account_exist':
        case 'phone_exist':
          UI_SelfRegForm.sendEvent(event)
          break
        case 'reset_password':
        case 'set_password':
          UI_RecoveryForm.sendEvent(event)
          break
        case 'signin':
          __loginForm(event.data).submit()
          break
        case 'signup':
          __signupForm(event.data)
          break
        case 'return':
          __listForm(event)
          break
        default:
          break
      }
    }
  }
  __constructor()

  function ElementMain() {
    let UI_Element_Bound = new ElementOverlay()
    let _wrap = new ElementWrap()
    let _headArea = new ElementHeader()
    UI_Element_Bound.insert = function (el) {
      return _wrap.insert(el)
    }
    UI_Element_Bound.container.appendChild(_wrap)
    UI_Element_Bound.appendChild(_headArea)
    UI_Element_Bound.hideFooter = function () {
      _wrap.hideFooter()
    }
    UI_Element_Bound.showFooter = function () {
      _wrap.showFooter()
    }
    return UI_Element_Bound
  }
  function ElementArrowReturn() {
    let UI_Element_Bound = document.createElement('a')
    UI_Element_Bound.classList.add('grv_watch__accounts-larr')
    UI_Element_Bound.innerHTML = '&#8592;'
    UI_Element_Bound.src = 'javascript: void(0);'

    UI_Element_Bound.addEventListener('click', function (e) {
      UI_Events.emit('return', e)
    })
    return UI_Element_Bound
  }
  function ElementOverlay() {
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('grv_watch__form-overlay')
    let _overlayImg = document.createElement('div')
    _overlayImg.classList.add('grv_watch__form-overlay-img')
    UI_Element_Bound.container = UI_Element_Bound.appendChild(_overlayImg)
    return UI_Element_Bound
  }
  function ElementWrap() {
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('grv_watch__login-form')
    let _contentArea = document.createElement('div')
    _contentArea.classList.add('grv_watch__login-form--content')

    let _footerArea = new ElementFooter()
    let _about = new ElementAbout()

    //UI_Element_Bound.appendChild(_headArea)
    UI_Element_Bound.appendChild(_contentArea)
    UI_Element_Bound.appendChild(_footerArea)
    UI_Element_Bound.appendChild(_about)

    UI_Element_Bound.insert = function (el) {
      _contentArea.childNodes.forEach((element) => {
        element.remove()
      })
      return _contentArea.appendChild(el)
    }
    UI_Element_Bound.hideFooter = function () {
      _footerArea.hide()
    }
    UI_Element_Bound.showFooter = function () {
      _footerArea.show()
    }
    return UI_Element_Bound
  }
  function ElementHeader() {
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('grv_watch__login-logo')
    let LogoAreaImg = document.createElement('div')
    LogoAreaImg.classList.add('grv_watch__login-logo--img')
    UI_Element_Bound.appendChild(LogoAreaImg)
    return UI_Element_Bound
  }
  function ElementAbout() {
    let lnkAbout = document.createElement('div')
    lnkAbout.classList.add('grv-watch__version-footer')
    let lnkVersion = UILink.create({ href: 'javascript:void(0);' })
    lnkVersion.setCaption('ver. ' + GRes.App.ver + ' ' + GRes.App.ver_name)
    lnkAbout.appendChild(lnkVersion)
    return lnkAbout
  }
  function ElementFooter() {
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('grv-watch__login-footer')

    let lnkRecoveryWrap = document.createElement('div')
    let lnkRecovery = document.createElement('a')
    lnkRecovery.innerHTML = GRes.Auth.restore[Preferences.G_LOC]
    lnkRecoveryWrap.appendChild(lnkRecovery)
    lnkRecovery.href = 'javascript:void(0);'
    lnkRecovery.addEventListener('click', function (e) {
      UI_Events.emit('recovery', e)
    })

    let lnkSelfRegWrap = document.createElement('div')
    let lnkSelfReg = document.createElement('a')
    lnkSelfReg.innerHTML = GRes.Auth.create[Preferences.G_LOC]
    lnkSelfRegWrap.appendChild(lnkSelfReg)
    lnkSelfReg.href = 'javascript:void(0);'
    lnkSelfReg.addEventListener('click', function (e) {
      UI_Events.emit('selfreg', e)
    })

    let btnTheme = document.createElement('button')
    btnTheme.classList.add('theme-toggle')
    btnTheme.setAttribute('type', 'button')
    btnTheme.setAttribute('title', 'Theme')

    function setTheme(isDark) {
      document.body.classList.toggle('__dark-theme', isDark)
      localStorage.setItem('theme', isDark ? 'dark' : 'light')

      btnTheme.classList.toggle('__active', isDark)
      btnTheme.innerHTML = isDark ? '&#9728;' : '&#9790;'

      document.querySelectorAll('.theme-toggle').forEach((button) => {
        button.classList.toggle('__active', isDark)
        button.innerHTML = isDark ? '&#9728;' : '&#9790;'
      })
    }

    btnTheme.addEventListener('click', function () {
      setTheme(!document.body.classList.contains('__dark-theme'))
    })

    setTheme(localStorage.getItem('theme') === 'dark')

    UI_Element_Bound.appendChild(lnkRecoveryWrap)
    UI_Element_Bound.appendChild(lnkSelfRegWrap)
    UI_Element_Bound.appendChild(btnTheme)

    UI_Element_Bound.show = function () {
      this.classList.remove('__disabled')
      return this
    }
    UI_Element_Bound.hide = function () {
      this.classList.add('__disabled')
      return this
    }
    return UI_Element_Bound
  }
  function UI_LocalUserAccountsList(_accounts) {
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('grv_watch__accounts-list')

    let _header = document.createElement('div')
    _header.classList.add('grv_watch__accounts-header')
    _header.innerHTML = GRes.Auth.select[Preferences.G_LOC] + ':'

    UI_Element_Bound.appendChild(_header)

    function __constructor() {
      _accounts.forEach(function (_item) {
        UI_Element_Bound.addItem(_item)
      })

      let btnAnotherLogin = new ElementAnotherLogin()
      UI_Element_Bound.appendChild(btnAnotherLogin)
      UI_Element_Bound.show = function () {
        this.classList.add('__enabled')
        return this
      }
      UI_Element_Bound.hide = function () {
        this.classList.remove('__enabled')
        return this
      }
    }

    UI_Element_Bound.addItem = function (_account) {
      let _elUserItem = new ElementAccountLoginItem(_account)

      _elUserItem.on('remove', function (e) {
        boundAccounts.delete(_account.login)
        _elUserItem.remove()
      })
      _elUserItem.on('select', function (e) {
        UI_Events.emit('select', _account)
      })
      this.appendChild(_elUserItem)
    }

    function ElementAnotherLogin() {
      let UI_Element_Bound = document.createElement('a')
      UI_Element_Bound.setAttribute('tabindex', '0')
      UI_Element_Bound.href = 'javascript: void(0);'
      UI_Element_Bound.classList.add('grv_watch__account-another-login')
      UI_Element_Bound.innerHTML = '+ ' + GRes.Auth.add[Preferences.G_LOC]
      UI_Element_Bound.addEventListener('click', function (e) {
        UI_Events.emit('other', e)
      })
      return UI_Element_Bound
    }
    function ElementAccountLoginItem(data) {
      let UI_Element_Events = new EventEmitter()
      let UI_Element_Bound = document.createElement('a')
      UI_Element_Bound.setAttribute('tabindex', '0')
      UI_Element_Bound.href = 'javascript: void(0);'
      UI_Element_Bound.classList.add('grv_watch__account-login-item')
      let _avatarWrap = document.createElement('div')
      _avatarWrap.classList.add('grv_watch__account-login--avatar-wrap')
      let _accountAvatar = UIAvatar.create()
      _avatarWrap.appendChild(_accountAvatar)
      let _accountWrap = document.createElement('div')
      _accountWrap.classList.add('grv_watch__account-login--display-wrap')
      let _accountName = document.createElement('div')
      _accountName.classList.add('grv_watch__account-login--display-name')
      let _accountLogin = document.createElement('div')
      _accountLogin.classList.add('grv_watch__account-login--display-login')
      let _accountDrop = document.createElement('button')
      _accountDrop.classList.add('grv_watch__account-login--drop')
      _accountDrop.innerHTML = '&#215;'
      _accountWrap.appendChild(_accountName)
      _accountWrap.appendChild(_accountLogin)

      UI_Element_Bound.appendChild(_avatarWrap)
      UI_Element_Bound.appendChild(_accountWrap)
      UI_Element_Bound.appendChild(_accountDrop)
      UI_Element_Bound.setData = function (data) {
        _accountAvatar.setData(data.name, data.avatar)
        _accountName.innerHTML = data.name
        _accountLogin.innerHTML = data.login
      }
      _accountDrop.addEventListener('click', function (e) {
        UI_Element_Events.emit('remove', e)
      })
      UI_Element_Bound.addEventListener('click', function (e) {
        if (e.target !== _accountDrop) UI_Element_Events.emit('select', e)
      })
      UI_Element_Bound.on = function (event, callback) {
        UI_Element_Events.on(event, callback)
      }
      UI_Element_Bound.on('select', function (e) {
        if (typeof UI_Element_Bound.onselect === 'function')
          UI_Element_Bound.onselect(e)
      })
      UI_Element_Bound.on('remove', function (e) {
        if (typeof UI_Element_Bound.onremove === 'function')
          UI_Element_Bound.onremove(e)
      })
      if (data) UI_Element_Bound.setData(data)
      return UI_Element_Bound
    }
    __constructor()
    return UI_Element_Bound
  }
  function UI_AddAccountForm() {
    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('grv_watch__accounts-add')

    let linkBack = new ElementArrowReturn()
    UI_Element_Bound.appendChild(linkBack)

    let _header = document.createElement('div')
    _header.classList.add('grv_watch__accounts-header')
    _header.innerHTML = GRes.Auth.intro[Preferences.G_LOC]

    UI_Element_Bound.appendChild(_header)

    let accountForm = document.createElement('form')
    accountForm.name = 'grvWatchNewAccountForm'
    accountForm.id = 'grv_watch__new-account-form'
    accountForm.setAttribute('method', 'post')

    let inEmail = document.createElement('input')
    inEmail.name = 'email'
    inEmail.setAttribute('type', 'text')
    inEmail.classList.add('grv_watch__login-in')
    inEmail.classList.add('grv_watch__field_focus')
    inEmail.setAttribute(
      'placeholder',
      GRes.Fields.mail.placeholder[window.G_LOC],
    )
    inEmail.setAttribute('autocomplete', 'off')
    inEmail.setAttribute('autofocus', 'autofocus')
    inEmail.setAttribute('tabindex', '0')

    let btnLogin = document.createElement('button')
    btnLogin.name = 'submit'
    btnLogin.classList.add('grv_watch__login-btn')
    btnLogin.setAttribute('type', 'button')
    btnLogin.innerHTML = GRes.Auth.signin[Preferences.G_LOC]
    btnLogin.onclick = function (e) {
      UI_Element_Bound.onsubmit(e)
    }

    UI_Element_Bound.elfocus = accountForm.appendChild(inEmail)
    accountForm.appendChild(btnLogin)

    UI_Element_Bound.appendChild(accountForm)
    UI_Element_Bound.show = function () {
      this.classList.add('__enabled')
      let _focusElement = document.querySelector('.grv_watch__field_focus')
      if (_focusElement) _focusElement.focus()
      return this
    }
    UI_Element_Bound.hide = function () {
      this.classList.remove('__enabled')
      return this
    }
    UI_Element_Bound.onsubmit = function (e) {
      UI_Events.emit('create', accountForm.email.value)
    }
    return UI_Element_Bound
  }
  function UI_SignUpForm() {
    let _existEmail = true,
      _existPhone = true

    let UI_Element_Bound = UIForm.create({ name: 'SignUP' })
    UI_Element_Bound.valid = false
    UI_Element_Bound.classList.add('grv_watch__signup-form')

    let formHeader = UI_Element_Bound.appendChild(document.createElement('div'))
    formHeader.classList.add('grv-watch-signup-header')
    let formBody = UI_Element_Bound.appendChild(document.createElement('div'))
    formBody.classList.add('grv-watch-signup-body')
    let formFooter = UI_Element_Bound.appendChild(document.createElement('div'))
    formFooter.classList.add('grv-watch-form-footer')

    let linkBack = new ElementArrowReturn()
    formHeader.appendChild(linkBack)

    let _title = document.createElement('h3')
    _title.innerHTML = GRes.Auth.join[Preferences.G_LOC]

    let _selector = new UI_Form_Selector(2)
    _selector.on('select', function (e) {
      /** ... */
    })

    formHeader.appendChild(_title)
    formHeader.appendChild(_selector)

    let _fs01 = UIForm.fieldset({}).hide()
    _fs01.classList.add('__signup--fset')
    let _fs02 = UIForm.fieldset({}).hide()
    _fs02.classList.add('__signup--fset')

    let lblName = UIText.Label({
      caption: GRes.Fields.name.caption[window.G_LOC],
    })
    let inpName = UITextEx.editName({
      name: 'name',
      placeholder: GRes.Fields.name.placeholder[window.G_LOC],
    })

    let lblURL = UIText.Label({
      caption: GRes.Fields.website.caption[window.G_LOC],
    })
    let inpURL = UITextEx.editURL({
      name: 'website',
      placeholder: GRes.Fields.website.placeholder[window.G_LOC],
    })

    let lblCompany = UIText.Label({
      caption: GRes.Fields.companyname.caption[window.G_LOC],
    })
    let inpCompany = UITextEx.editOrganizationName({
      name: 'company',
      placeholder: GRes.Fields.companyname.placeholder[Preferences.G_LOC],
    })

    let lblPhone = UIText.Label({
      caption: GRes.Fields.phone.caption[window.G_LOC],
    })
    let inpPhone = UITextEx.editPhone({
      name: 'phone',
      placeholder: GRes.Fields.phone.placeholder[window.G_LOC],
    })

    let lblEmail = UIText.Label({
      caption: GRes.Fields.mail.caption[window.G_LOC],
    })
    let inpEmail = UITextEx.editMail({
      name: 'email',
      placeholder: GRes.Fields.mail.placeholder[window.G_LOC],
    })

    let lblPassw = UIText.Label({
      caption: GRes.Fields.password.caption[window.G_LOC],
    })
    let inpPassw = UITextEx.editPassword({
      name: 'passwd',
      placeholder: GRes.Fields.password.placeholder[window.G_LOC],
    })

    let lblRPassw = UIText.Label({
      caption: GRes.Fields.passwordagain.caption[window.G_LOC],
    })
    let inpRPassw = UIText.editPassword({
      name: 'rpasswd',
      placeholder: GRes.Fields.passwordagain.placeholder[window.G_LOC],
    })

    let inpToken = UIText.inputHidden({ name: 'token' })

    let btnNext01 = UIButton.Next({
      name: 'next',
      caption: GRes.Button.Next[window.G_LOC],
      autocomplete: 'off',
    })
    btnNext01.classList.add('__button')
    btnNext01.disable()

    let btnSubmit = UIButton.Submit({
      name: 'submit',
      caption: GRes.Button.SignUp[window.G_LOC],
      autocomplete: 'off',
    })
    btnSubmit.classList.add('__button')
    btnSubmit.disable()

    let _wrap01 = wrapNode(
      [lblEmail, inpEmail, inpToken],
      'grv-watch-setting-field',
    )
    let _wrap02 = wrapNode([lblPassw, inpPassw], 'grv-watch-setting-field')
    let _wrap03 = wrapNode([lblRPassw, inpRPassw], 'grv-watch-setting-field')
    let _wrap04 = wrapNode([lblName, inpName], 'grv-watch-setting-field')
    let _wrap05 = wrapNode([lblPhone, inpPhone], 'grv-watch-setting-field')
    let _wrap06 = wrapNode([lblCompany, inpCompany], 'grv-watch-setting-field')
    //let _wrap07 				=	wrapNode([lblURL, inpURL],"grv-watch-setting-field")

    _fs01.appendChild(_wrap01)
    _fs01.appendChild(_wrap02)
    _fs01.appendChild(_wrap03)
    _fs01.appendChild(btnNext01)

    _fs02.appendChild(_wrap04)
    _fs02.appendChild(_wrap05)
    _fs02.appendChild(_wrap06)
    //_fs02.appendChild(_wrap07)
    _fs02.appendChild(btnSubmit)

    formBody.appendChild(_fs01)
    formBody.appendChild(_fs02)

    UI_Element_Bound.show = function () {
      this.classList.add('__enabled')
      let _focusElement = document.querySelector('.grv_watch__field_focus')
      if (_focusElement) _focusElement.focus()
      return this
    }
    UI_Element_Bound.hide = function () {
      this.classList.remove('__enabled')
      return this
    }
    UI_Element_Bound.sendEvent = function (event) {
      if (!event || typeof event.type != 'string') return
      switch (event.type) {
        case 'phone_exist':
          _existPhone = event.data.exist

          if (_existPhone) inpPhone.error({ type: 'exist' })
          else inpPhone.error(null)

          _handleVerifySet02(event)
          break
        case 'account_exist':
          _existEmail = event.data.exist

          if (_existEmail) inpEmail.error({ type: 'exist' })
          else inpEmail.error(null)

          _handleVerifySet01(event)
          break
        case 'set_data':
          if (event.data && event.data.token) {
            let token = event.data.token
            inpToken.value = token
          }
          break
        default:
          break
      }
    }
    UI_Element_Bound.step = function (n) {
      if (typeof n === 'number') {
        switch (n) {
          case 1:
            _fs02.hide()
            _fs01.show()
            btnNext01.disable()
            _selector.select(0)
            break
          case 2:
            _fs01.hide()
            _fs02.show()
            _selector.select(1)
            break
        }
      }
    }
    inpEmail.addEventListener('change', function (e) {
      if (inpEmail.valid)
        UI_Events.emit('verify', { key: e.target.name, value: e.target.value })
    })
    inpPhone.addEventListener('change', function (e) {
      if (inpPhone.valid)
        UI_Events.emit('verify', { key: e.target.name, value: e.target.value })
    })
    inpRPassw.addEventListener('keyup', function (e) {
      inpRPassw.valid = passwdValidate(inpPassw, inpRPassw)
    })

    inpEmail.addEventListener('change', _handleVerifySet01)
    inpEmail.addEventListener('input', (e) => {
      _existEmail = true
      _handleVerifySet01(e)
    })

    inpPassw.addEventListener('keyup', _handleVerifySet01)
    inpRPassw.addEventListener('keyup', _handleVerifySet01)

    inpPhone.addEventListener('change', _handleVerifySet02)
    inpPhone.addEventListener('input', (e) => {
      _existPhone = true
      _handleVerifySet02(e)
    })

    inpName.addEventListener('keyup', _handleVerifySet02)
    inpURL.addEventListener('keyup', _handleVerifySet02)

    inpCompany.addEventListener('change', _handleVerifySet02)
    inpCompany.addEventListener('keyup', _handleVerifySet02)

    btnNext01.addEventListener('click', function (e) {
      UI_Element_Bound.step(2)
    })
    linkBack.addEventListener('click', function (e) {
      UI_Element_Bound.reset()
    })

    function _handleVerifySet01(e) {
      let _valid = UI_Element_Bound.verify(1)
      btnNext01.disable(!_valid)
      return _valid
    }
    function _handleVerifySet02(e) {
      let _valid = UI_Element_Bound.verify(2)
      btnSubmit.disable(!_valid)
      return _valid
    }

    UI_Element_Bound.addEventListener('reset', function (e) {
      this.step(1)
    })
    UI_Element_Bound.init = function () {
      this.step(1)
      return this
    }
    UI_Element_Bound.verify = function (page) {
      let _res

      let _valid01 = Boolean(
          !_existEmail && inpEmail.valid && inpPassw.valid && inpRPassw.valid,
        ),
        _valid02 = Boolean(
          !_existPhone && inpName.valid && inpPhone.valid && inpCompany.valid,
        )

      switch (page) {
        case 1:
          _res = _valid01
          break
        case 2:
          _res = _valid02
          break
        default:
          _res = _valid01 && _valid02
          break
      }
      return _res
    }

    UI_Element_Bound.addEventListener('submit', function (e) {
      e.preventDefault()
      let _data = UIForm.toObject(this)
      if (typeof _data.website != 'string' || _data.wesite == '') {
        let _website = 'site-' + _data.email.replace('@', '-')
        _data.website = _website
      }
      if (typeof _data.company != 'string' || _data.wesite == '') {
        let _company = 'company-' + _data.email.replace('@', '-')
        _data.company = _company
      }
      if (UI_Element_Bound.verify()) UI_Events.emit('signup', _data)
    })

    return UI_Element_Bound
  }
  function UI_RecoveryPasswordForm() {
    let UI_Element_Bound = UIForm.create({ name: 'RecoveryPassword' })
    UI_Element_Bound.valid = false
    UI_Element_Bound.classList.add('grv_watch__recovery-form')

    let formHeader = UI_Element_Bound.appendChild(document.createElement('div'))
    formHeader.classList.add('grv-watch-recovery-header')
    let formBody = UI_Element_Bound.appendChild(document.createElement('div'))
    formBody.classList.add('grv-watch-recovery-body')
    let formFooter = UI_Element_Bound.appendChild(document.createElement('div'))
    formFooter.classList.add('grv-watch-recovery-footer')

    let linkBack = new ElementArrowReturn()
    formHeader.appendChild(linkBack)

    let _status = document.createElement('span')

    formFooter.appendChild(_status)

    let _title = document.createElement('h3')
    _title.innerHTML = GRes.Auth.recovery[Preferences.G_LOC]

    let _selector = new UI_Form_Selector(2)
    _selector.on('select', function (e) {
      /** ... */
    })

    formHeader.appendChild(_title)
    formHeader.appendChild(_selector)

    let _fs01 = UIForm.fieldset({}).hide()
    _fs01.classList.add('__recovery--fset')
    let _fs02 = UIForm.fieldset({}).hide()
    _fs02.classList.add('__recovery--fset')

    let lblEmail = UIText.Label({
      caption: GRes.Fields.mail.caption[window.G_LOC],
    })
    let inpEmail = UITextEx.editMail({
      name: 'email',
      placeholder: GRes.Fields.mail.placeholder[window.G_LOC],
    })

    let lblVerifycationCode = UIText.Label({
      caption: GRes.Fields.verifycationCode.caption[window.G_LOC],
    })
    let inpVerifycationCode = UITextEx.editText({
      name: 'code',
      placeholder: GRes.Fields.verifycationCode.placeholder[window.G_LOC],
    })

    let lblPassw = UIText.Label({
      caption: GRes.Fields.password.caption[window.G_LOC],
    })
    let inpPassw = UITextEx.editPassword({
      name: 'passwd',
      placeholder: GRes.Fields.password.placeholder[window.G_LOC],
    })

    let lblRPassw = UIText.Label({
      caption: GRes.Fields.passwordagain.caption[window.G_LOC],
    })
    let inpRPassw = UIText.editPassword({
      name: 'rpasswd',
      placeholder: GRes.Fields.passwordagain.placeholder[window.G_LOC],
    })

    let btnNext01 = UIButton.Next({
      name: 'next',
      caption: GRes.Button.RecoveryPassword[window.G_LOC],
      autocomplete: 'off',
    })
    btnNext01.classList.add('__button')
    btnNext01.disable()

    let btnSubmit = UIButton.Submit({
      name: 'submit',
      caption: GRes.Button.ChangePassword[Preferences.G_LOC],
      autocomplete: 'off',
    })
    btnSubmit.classList.add('__button')
    btnSubmit.disable()

    linkBack.addEventListener('click', function (e) {
      UI_Element_Bound.reset()
    })

    let _wrap01 = wrapNode([lblEmail, inpEmail], 'grv-watch-setting-field')
    let _wrap02 = wrapNode(
      [lblVerifycationCode, inpVerifycationCode],
      'grv-watch-setting-field',
    )
    let _wrap03 = wrapNode([lblPassw, inpPassw], 'grv-watch-setting-field')
    let _wrap04 = wrapNode([lblRPassw, inpRPassw], 'grv-watch-setting-field')

    _fs01.appendChild(_wrap01)
    _fs01.appendChild(btnNext01)

    _fs02.appendChild(_wrap02)
    _fs02.appendChild(_wrap03)
    _fs02.appendChild(_wrap04)
    _fs02.appendChild(btnSubmit)

    formBody.appendChild(_fs01)
    formBody.appendChild(_fs02)

    UI_Element_Bound.show = function () {
      this.classList.add('__enabled')
      let _focusElement = document.querySelector('.grv_watch__field_focus')
      if (_focusElement) _focusElement.focus()
      return this
    }
    UI_Element_Bound.hide = function () {
      this.classList.remove('__enabled')
      return this
    }
    UI_Element_Bound.sendEvent = function (event) {
      if (!event) return
      UI_Element_Bound.setResponce(event.data.code)
    }
    UI_Element_Bound.step = function (n) {
      if (typeof n === 'number') {
        switch (n) {
          case 1:
            _fs02.hide()
            _fs01.show()
            btnNext01.disable()
            _selector.select(0)
            UI_Element_Bound.setResponce(0)
            break
          case 2:
            _fs01.hide()
            _fs02.show()
            _selector.select(1)
            break
        }
      }
    }
    UI_Element_Bound.setResponce = function (code) {
      let _message = ''
      switch (code) {
        case 100:
          _message = GRes.Auth.responce.r_100[Preferences.G_LOC]
          break
        case 101:
          _message = GRes.Auth.responce.r_101[Preferences.G_LOC]
          break
        case 111:
        case 121:
        case 199:
          _message = GRes.Auth.responce.r_102[Preferences.G_LOC]
          break
        default:
          _message = ''
          break
      }
      _status.innerHTML = _message
    }

    inpEmail.addEventListener('input', _handleVerifySet01)

    inpVerifycationCode.addEventListener('change', _handleVerifySet02)

    inpPassw.addEventListener('input', _handleVerifySet02)
    inpRPassw.addEventListener('input', _handleVerifySet02)

    btnNext01.addEventListener('click', function (e) {
      if (UI_Element_Bound.verify(1)) {
        let _reqData = { email: inpEmail.value }
        UI_Events.emit('reset_password', _reqData)
        UI_Element_Bound.step(2)
      }
    })
    linkBack.addEventListener('click', function (e) {
      UI_Element_Bound.reset()
    })

    function _handleVerifySet01(e) {
      let _valid = inpEmail.verify()
      btnNext01.disable(!_valid)
      return _valid
    }
    function _handleVerifySet02(e) {
      inpRPassw.valid = passwdValidate(inpPassw, inpRPassw)
      let _valid =
        inpVerifycationCode.valid && inpPassw.valid && inpRPassw.valid
      btnSubmit.disable(!_valid)
      return _valid
    }

    UI_Element_Bound.addEventListener('reset', function (e) {
      this.step(1)
    })
    UI_Element_Bound.init = function () {
      this.step(1)
      return this
    }
    UI_Element_Bound.verify = function (page) {
      let _res = false
      let _valid01 = inpEmail.value
      let _valid02 =
        inpVerifycationCode.valid && inpPassw.valid && inpRPassw.valid

      switch (page) {
        case 1:
          _res = _valid01
          break
        case 2:
          _res = _valid02
          break
        default:
          _res = _valid01 && _valid02
          break
      }
      return _res
    }

    UI_Element_Bound.addEventListener('submit', function (e) {
      e.preventDefault()
      if (UI_Element_Bound.verify())
        UI_Events.emit('set_password', Form.toObject(this))
    })

    return UI_Element_Bound
  }
  function UI_AccountLoginForm(data) {
    function ElementAccount(data) {
      let UI_Element_Bound = document.createElement('a')
      UI_Element_Bound.setAttribute('tabindex', '0')
      UI_Element_Bound.href = 'javascript: void(0);'
      UI_Element_Bound.classList.add('grv_watch__account-user')
      let _avatarWrap = document.createElement('div')
      _avatarWrap.classList.add('grv_watch__account-login--avatar-wrap')
      let _accountAvatar = UIAvatar.create()
      _avatarWrap.appendChild(_accountAvatar)
      let _accountWrap = document.createElement('div')
      _accountWrap.classList.add('grv_watch__account-login--display-wrap')
      let _accountName = document.createElement('div')
      _accountName.classList.add('grv_watch__account-login--display-name')
      let _accountLogin = document.createElement('div')
      _accountLogin.classList.add('grv_watch__account-login--display-login')
      _accountWrap.appendChild(_accountName)
      _accountWrap.appendChild(_accountLogin)

      UI_Element_Bound.appendChild(_avatarWrap)
      UI_Element_Bound.appendChild(_accountWrap)
      UI_Element_Bound.setData = function (data) {
        _accountAvatar.setData(
          data.name ? data.name : data.login,
          data.avatar ? data.avatar : null,
        )
        _accountName.innerHTML = data.name ? data.name : data.login
        _accountLogin.innerHTML = data.name ? data.login : ''
      }
      UI_Element_Bound.addEventListener('click', function (e) {
        UI_Events.emit('return', e)
      })
      if (data) UI_Element_Bound.setData(data)
      return UI_Element_Bound
    }

    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('grv_watch__accounts-login')

    let linkBack = new ElementArrowReturn()
    linkBack.classList.add('grv_watch__login-back')
    UI_Element_Bound.appendChild(linkBack)

    // let _header = document.createElement('div')
    // _header.classList.add('grv_watch__accounts-header')
    // _header.classList.add('grv_watch__auth-hero')

    // let authHeroIcon = document.createElement('img')
    // authHeroIcon.src = './img/general/icon-update-dialog.svg'
    // authHeroIcon.alt = ''

    // _header.innerHTML = ''
    // _header.appendChild(authHeroIcon)

    // UI_Element_Bound.appendChild(_header)

    let _header = document.createElement('div')
    _header.classList.add('grv_watch__accounts-header')
    _header.innerHTML = GRes.Auth.intro[Preferences.G_LOC]

    UI_Element_Bound.appendChild(_header)

    let loginForm = document.createElement('form')
    loginForm.name = 'grvWatchLoginForm'
    loginForm.id = 'grv_watch__login-form'
    loginForm.setAttribute('method', 'post')
    loginForm.setAttribute('autocomplete', 'on')

    let inAccount = new ElementAccount(data)

    let inLogin = document.createElement('input')
    inLogin.classList.add('grv_watch__authform--username')
    inLogin.name = 'login'
    inLogin.setAttribute('type', 'text')
    inLogin.setAttribute('autocomplete', 'username')

    let inPassword = document.createElement('input')
    inPassword.name = 'password'
    inPassword.classList.add('grv_watch__login-in')
    inPassword.classList.add('grv_watch__field_focus')
    inPassword.id = 'grv_watch__in-password'
    inPassword.setAttribute(
      'placeholder',
      GRes.Fields.password.placeholder[window.G_LOC],
    )
    inPassword.setAttribute('type', 'password')
    inPassword.setAttribute('autocomplete', 'current-password')
    inPassword.setAttribute('autocorrect', 'off')
    inPassword.setAttribute('autocapitalize', 'off')
    inPassword.setAttribute('autofocus', 'autofocus')
    inPassword.setAttribute('tabindex', '0')
    inPassword.style.paddingRight = '44px'

    let passwordFieldWrap = document.createElement('div')
    passwordFieldWrap.classList.add('grv_watch__password-field')
    passwordFieldWrap.style.position = 'relative'
    passwordFieldWrap.style.display = 'flex'
    passwordFieldWrap.style.alignItems = 'center'

    function closeLoginFormWithAnimation(e) {
      e.preventDefault()
      e.stopImmediatePropagation()

      passwordFieldWrap.classList.remove('__visible')
      linkBack.classList.remove('__visible')

      setTimeout(() => {
        UI_Events.emit('return', e)
      }, 360)
    }

    linkBack.addEventListener('click', closeLoginFormWithAnimation, true)
    inAccount.addEventListener('click', closeLoginFormWithAnimation, true)

    let btnTogglePassword = document.createElement('button')
    btnTogglePassword.setAttribute('type', 'button')
    btnTogglePassword.setAttribute('aria-label', 'Toggle password visibility')
    btnTogglePassword.setAttribute('title', 'Show password')
    btnTogglePassword.style.position = 'absolute'
    btnTogglePassword.style.right = '12px'
    btnTogglePassword.style.top = '50%'
    btnTogglePassword.style.transform = 'translateY(-50%)'
    btnTogglePassword.style.display = 'flex'
    btnTogglePassword.style.alignItems = 'center'
    btnTogglePassword.style.justifyContent = 'center'
    btnTogglePassword.style.width = '24px'
    btnTogglePassword.style.height = '24px'
    btnTogglePassword.style.padding = '0'
    btnTogglePassword.style.border = '0'
    btnTogglePassword.style.background = 'transparent'
    btnTogglePassword.style.cursor = 'pointer'
    btnTogglePassword.style.color = '#6b7280'

    function _getPasswordVisibilityIcon(isVisible) {
      return isVisible ? eyeIcon : eyeCloseIcon
    }

    function _setPasswordVisibility(isVisible) {
      inPassword.setAttribute('type', isVisible ? 'text' : 'password')
      btnTogglePassword.innerHTML = `<img src="${_getPasswordVisibilityIcon(isVisible)}" alt="" width="20" height="20" />`

      btnTogglePassword.setAttribute(
        'title',
        isVisible ? 'Hide password' : 'Show password',
      )
      btnTogglePassword.setAttribute(
        'aria-pressed',
        isVisible ? 'true' : 'false',
      )
    }

    btnTogglePassword.addEventListener('mousedown', function (e) {
      e.preventDefault()
    })
    btnTogglePassword.addEventListener('click', function () {
      _setPasswordVisibility(inPassword.getAttribute('type') === 'password')
    })

    _setPasswordVisibility(false)
    passwordFieldWrap.appendChild(inPassword)
    passwordFieldWrap.appendChild(btnTogglePassword)

    inPassword.addEventListener('keypress', _capsLockDetect.bind(UI_Events))
    inPassword.addEventListener('keydown', _capsLockDetect.bind(UI_Events))
    inPassword.addEventListener('blur', function (e) {
      setTimeout(() => _idCapsLock.classList.remove('__active'), 2000)
    })
    inPassword.addEventListener('keyup', _afterPasswordChange.bind(inPassword))
    inPassword.addEventListener('change', _afterPasswordChange.bind(inPassword))

    let _idCapsLock = document.createElement('div')
    _idCapsLock.classList.add('grv_watch__capslock-indicator')
    let _sCapsLock = _idCapsLock.appendChild(document.createElement('span'))
    _sCapsLock.innerHTML = GRes.Fields.capsLock.caption[Preferences.G_LOC]
    _idCapsLock.show = function (e) {
      if (e === undefined || e === true) {
        this.classList.add('__active')
      } else if (e === false) {
        this.classList.remove('__active')
      }
    }
    _idCapsLock.hide = function () {
      this.classList.remove('__active')
    }

    let btnLogin = document.createElement('button')
    btnLogin.name = 'btnSubmit'
    btnLogin.classList.add('grv_watch__login-btn')
    btnLogin.setAttribute('type', 'submit')
    btnLogin.innerHTML = GRes.Auth.signin[Preferences.G_LOC]
    btnLogin.setAttribute('autocomplete', 'off')

    let responseArea = document.createElement('div')
    responseArea.classList.add('grv-watch__login-response')

    loginForm.appendChild(inAccount)
    loginForm.appendChild(inLogin)
    loginForm.appendChild(passwordFieldWrap)
    loginForm.appendChild(_idCapsLock)
    loginForm.appendChild(btnLogin)
    loginForm.appendChild(responseArea)

    UI_Element_Bound.appendChild(loginForm)

    loginForm.addEventListener('submit', _handleSubmitSignIn)
    loginForm.addEventListener('submit', (e) => e.preventDefault())

    UI_Element_Bound.setResponce = function (text) {
      responseArea.innerHTML = text
    }

    UI_Element_Bound.show = function () {
      this.classList.add('__enabled')
      passwordFieldWrap.classList.remove('__visible')
      linkBack.classList.remove('__visible')

      requestAnimationFrame(() => {
        passwordFieldWrap.classList.add('__visible')
        linkBack.classList.add('__visible')

        let _focusElement = document.querySelector('.grv_watch__field_focus')
        if (_focusElement) _focusElement.focus()
      })

      return this
    }

    UI_Element_Bound.hide = function () {
      passwordFieldWrap.classList.remove('__visible')

      setTimeout(() => {
        this.classList.remove('__enabled')
      }, 360)

      return this
    }

    UI_Element_Bound.capslock = function (e) {
      _idCapsLock.show(e)
    }
    UI_Element_Bound.setData = function (data) {
      inAccount.setData(data)
      inLogin.value = data.login
      if (data && typeof data.password === 'string')
        inPassword.value = data.password
      return UI_Element_Bound
    }
    UI_Element_Bound.submit = function (e) {
      _handleSubmitSignIn(e)
    }
    function _afterPasswordChange() {}
    function _handleSubmitSignIn(e) {
      if (loginForm.login.value && loginForm.password.value) {
        UI_Element_Bound.setResponce(
          '<img class="grv_watch__auth-loading-icon" src="./img/general/icon-update-dialog.svg" alt="" />',
        )

        UI_Events.emit('login', {
          login: loginForm.login.value,
          password: loginForm.password.value,
        })
      }
    }

    return UI_Element_Bound
  }
  function UI_Form_Selector(num) {
    let bundle = document.createElement('div')
    bundle.rows = []

    bundle.classList.add('gwf__form-selector--vertical')
    let _container = document.createElement('div')
    _container.classList.add('_container')
    bundle.appendChild(_container)

    let UI_Events = new EventEmitter()
    bundle.on = function (event, listener) {
      UI_Events.on(event, listener)
    }

    bundle.add = function () {
      let _item = ElementItem()
      let _index = bundle.rows.push(_container.appendChild(_item))

      _item.addEventListener('click', function (e) {
        UI_Events.emit('select', { index: _index, target: _item })
      })
    }
    bundle.select = function (index) {
      bundle.rows.forEach((_row) => {
        _row.select(false)
      })
      if (bundle.rows[index] instanceof HTMLDivElement)
        bundle.rows[index].select(true)
    }
    bundle.fill = function (_num) {
      if (typeof num === 'number') {
        for (let i = 0; i < _num; i++) {
          bundle.add()
        }
      }
    }

    function ElementItem(options) {
      let _item = document.createElement('div')
      _item.classList.add('_item')

      _item.select = function (state) {
        if (state === undefined || state === true)
          this.classList.add('__active')
        else if (state === false) this.classList.remove('__active')
      }

      return _item
    }

    if (typeof num === 'number') bundle.fill(num)

    return bundle
  }
}
