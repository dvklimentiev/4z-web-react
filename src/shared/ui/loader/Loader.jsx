import loadingIcon from '../../../assets/img/svg/rolling-splash-2.svg'
import './loader.css'

export default function Loader({ className = '' }) {
  return (
    <div
      className={`app-loader ${className}`}
      role="status"
      aria-label="Загрузка"
    >
      <img src={loadingIcon} alt="" />
    </div>
  )
}
