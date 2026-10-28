import Loader from '../../../../../shared/ui/loader/Loader'
import SchemeDetail from './SchemeDetail'
import SchemeEmptyState from './SchemeEmptyState'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function SchemeDetailContent({
  canUpdate = false,
  scheme,
  schemesManager,
  isLoading,
  error,
  onBack,
  onEdit,
  onUpdate,
}) {
  const { t } = useTranslation()

  const errorKeys = {
    detailLoad: 'schemes.errors.detailLoad',
    schemeRequired: 'schemes.errors.schemeRequired',
    update: 'schemes.errors.update',
    create: 'schemes.errors.create',
    editorSchemeRequired: 'schemes.errors.editorSchemeRequired',
    save: 'schemes.errors.save',
    remove: 'schemes.errors.remove',
  }

  const errorText =
    error?.message || t(errorKeys[error?.code] || 'schemes.errors.detailLoad')

  if (!scheme) {
    if (isLoading) {
      return <Loader className="scheme-detail-state" />
    }

    if (error) {
      return <p className="scheme-detail-state">{errorText}</p>
    }

    return <SchemeEmptyState />
  }

  return (
    <div className="scheme-detail-wrap">
      <SchemeDetail
        canUpdate={canUpdate}
        scheme={scheme}
        schemesManager={schemesManager}
        onBack={onBack}
        onEdit={onEdit}
        onUpdate={onUpdate}
      />

      {isLoading && (
        <div className="scheme-detail-overlay">
          <Loader />
        </div>
      )}
    </div>
  )
}
