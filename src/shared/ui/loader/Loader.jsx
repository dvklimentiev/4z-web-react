import loadingIcon from '../../../assets/global/loader.svg'
import './loader.css'
import { useTranslation } from '../../lib/localization'

export default function Loader({ className = '' }) {
  const { t } = useTranslation()

  return (
    <div
      className={`app-loader ${className}`}
      role="status"
      aria-label={t('common.status.loading')}
    >
      <img src={loadingIcon} alt="" />
    </div>
  )
}
