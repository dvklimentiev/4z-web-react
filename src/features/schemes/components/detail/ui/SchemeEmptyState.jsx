import emptyStateIcon from '../../../../../assets/schemes/empty-state.png'

export default function SchemeEmptyState() {
  return (
    <div className="scheme-empty-state">
      <img src={emptyStateIcon} alt="" />
      <p>Выберите схему из списка</p>
    </div>
  )
}
