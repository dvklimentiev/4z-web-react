import './main.scss'

const UIForm = {
    create: function (a) {
      var node = document.createElement('form')
      node.setAttribute('method', 'POST')
      node.setAttribute('active', 'javascript:void(0);')
      node.setAttribute('name', a.name)
      return node
    },
    fieldset: function (a) {
      let node = document.createElement('fieldset')
      node.classList.add('gwf__fieldset')
      node.classList.add('__visible')
      if (a && typeof a.caption === 'string') {
        let _legend = document.createElement('legend')
        _legend.innerHTML = a.caption
        node.appendChild(_legend)
      }
      node.show = function () {
        this.classList.add('__visible')
        return this
      }
      node.hide = function () {
        this.classList.remove('__visible')
        return this
      }
      return node
    },
    toObject: function (form, filter) {
      var rObject = {}
      if (form) {
        for (let i = 0; i < form.elements.length; i++) {
          if (
            form.elements[i].tagName == 'INPUT' ||
            form.elements[i].tagName == 'SELECT' ||
            form.elements[i].tagName == 'TEXTAREA'
          ) {
            let _item = {}
            let _key = form.elements[i].name
            let _value
            if (form.elements[i].type == 'checkbox') {
              _value = form.elements[i].checked
            } else {
              _value = form.elements[i].value
            }
            _item[_key] = _value
            if (filter === void 0 || (typeof filter === 'function' && filter(_key, _value)))
              rObject = Object.assign(rObject, _item)
          }
        }
      }
      return rObject
    },
}

export default UIForm