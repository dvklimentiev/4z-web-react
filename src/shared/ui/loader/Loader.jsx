import loadingIcon from '../../../assets/global/loader.svg'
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
