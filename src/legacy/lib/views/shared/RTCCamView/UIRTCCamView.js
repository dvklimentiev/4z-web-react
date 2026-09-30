import UIView from 'UIKit/View'

export default class UIRTCCamView extends UIView {
  constructor() {
    super()

    let bound = this
    bound.element = createView()

    var modal = document.getElementById('modal')

    var closeModalBtn = document.getElementById('closeModalBtn')

    function createView() {
      let element = document.createElement('div')
      element.classList.add('rtc-camera--holder')
      let btnOpen = document.createElement('button')
      btnOpen.innerHTML = 'Вкл.'
      btnOpen.setAttribute('id', 'openModalBtn')
      btnOpen.classList.add('rtc-camera--controll-item')
      // btnOpen.addEventListener('click', (e) => {
      // start('camera1', 'video1', 'openModalBtn')
      // })
      btnOpen.disabled = true
      btnOpen.title = 'Предпросмотр временно недоступен'
      let modal = document.createElement('div')
      modal.setAttribute('id', 'modal')
      modal.classList.add('rtc-camera--wrap')
      let modalContent = document.createElement('div')
      modalContent.classList.add('rtc-camera--content')
      let btnClose = document.createElement('span')
      btnClose.innerHTML = 'X'
      btnClose.setAttribute('id', 'closeModalBtn')
      btnClose.classList.add('close')
      let elVideo = document.createElement('video')
      elVideo.setAttribute('src', '')
      elVideo.setAttribute('id', 'video1')
      elVideo.setAttribute('autoplay', 'true')
      elVideo.setAttribute('playsinline', 'true')

      modalContent.appendChild(btnClose)
      modalContent.appendChild(elVideo)
      modalContent.appendChild(btnOpen)

      modal.appendChild(modalContent)
      element.appendChild(modal)

      btnOpen.addEventListener('click', function () {
        //modal.style.display = 'block'
      })

      btnClose.addEventListener('click', function () {
        //modal.style.display = 'none'
      })

      return element
    }
  }
}
