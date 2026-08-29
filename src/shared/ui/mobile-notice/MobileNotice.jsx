import logo from '../../../assets/global/logo.png'
import './mobileNotice.css'

export default function MobileNotice() {
  return (
    <section className="mobile-notice">
      <img className="mobile-notice__logo" src={logo} alt="4Z-Диспетчер" />

      <h1>4Z-Диспетчер</h1>

      <p>Мобильная версия 4Z-Диспетчер находится в разработке</p>
    </section>
  )
}
