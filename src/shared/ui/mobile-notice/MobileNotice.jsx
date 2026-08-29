import logo from '../../../assets/global/logo.png'
import './mobileNotice.css'
import { useTranslation } from '../../lib/localization'

export default function MobileNotice() {
  const { t } = useTranslation()

  return (
    <section className="mobile-notice">
      <img className="mobile-notice__logo" src={logo} alt={t('product.name')} />

      <h1>{t('product.name')}</h1>

      <p>{t('mobileNotice.message')}</p>
    </section>
  )
}
