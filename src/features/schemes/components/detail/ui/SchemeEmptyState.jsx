import emptyStateIcon from '../../../../../assets/schemes/empty-state.png'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function SchemeEmptyState() {
  const { t } = useTranslation()
  return (
    <div className="scheme-empty-state">
      <img src={emptyStateIcon} alt="" />
      <p>{t('schemes.emptyState.selectFromList')}</p>
    </div>
  )
}
