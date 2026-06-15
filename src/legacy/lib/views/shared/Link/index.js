import { GMain } from '@/helpers/ui/index.js'
import Preferences from 'Lib/preferences'

export default class UILink {
    static create(options) {
      let _node = this.node()
      if (options instanceof Object) _node.setNodeAttributes(options)
      return _node
    }
    static node(options) {
      var node = document.createElement('a')
      node.setNodeAttributes = function (a) {
        GMain.setAttributes(this, a)
        return this
      }
      node.setCaption = function (text) {
        node.innerHTML = text
        return this
      }
      node.afterUpdate = function (e) {
        /* .. */
        return this
      }
      return node
    }
    static referrer(href) {
      let _url = parse_url(href)
      let _node = this.node()
      _node.setNodeAttributes({ title: href ? href : '', href: 'javascript:void(0);' })
      let _lnkCaption = this.referrerName(_url.hostname)
      _node.setCaption(_lnkCaption)
    }
    static referrerName(hostname) {
      //Поисковые системы
      if (!hostname) return '-'
      if (hostname.match(/google/)) return 'Google'
      else if (hostname.match(/yandex/)) return 'Yandex'
      else if (hostname.match(/rambler/)) return 'Rambler'
      else if (hostname.match(/mail.ru/)) return 'Mail.Ru'
      else if (hostname.match(/mail.ru/)) return 'Mail.Ru'
      else if (hostname.match(/yahoo/)) return 'Yahoo'
      else if (hostname.match(/bing.com/)) return 'Bing'
      else if (hostname.match(/msn.com/)) return 'MSN'
      //Соиальные сети
      else if (hostname.match(/vk.com/)) return 'ВКонтакте'
      else if (hostname.match(/facebook.com/)) return 'Facebook'
      else if (hostname.match(/instagramm.com/)) return 'Instagramm'
      else if (hostname.match(/twitter.com/)) return 'Twitter'
      else if (hostname.match(/youtube.com/)) return 'Twitter'
      else return GRes.Links.reflink[Preferences.G_LOC]
    }
  }