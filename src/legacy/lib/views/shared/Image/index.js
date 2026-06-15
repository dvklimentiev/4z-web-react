import './main.scss'

export default class UIImage {
    static create(options) {
      let node = document.createElement('div')
      node.classList.add('gwf_image')
  
      let _img = document.createElement('div')
      _img.classList.add('gwf_image--content')
  
      node.appendChild(_img)
      node.setAttribute('title', '')
  
      node.setSource = function (src) {}
      node.setTitle = function (title) {
        node.setAttribute('title', title)
      }
      node.setStyle = function (style) {
        _img.classList.add(style)
      }
      return node
    }
}
