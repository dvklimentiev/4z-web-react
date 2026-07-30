import Loader from '../../../../../shared/ui/loader/Loader'
import SchemeDetail from './SchemeDetail'
import SchemeEmptyState from './SchemeEmptyState'

export default function SchemeDetailContent({
  scheme,
  schemesManager,
  isLoading,
  error,
  onBack,
  onEdit,
  onUpdate,
}) {
  if (!scheme) {
    if (isLoading) {
      return <Loader className="scheme-detail-state" />
    }

    if (error) {
      return <p className="scheme-detail-state">{error}</p>
    }

    return <SchemeEmptyState />
  }

  return (
    <div className="scheme-detail-wrap">
      <SchemeDetail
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
