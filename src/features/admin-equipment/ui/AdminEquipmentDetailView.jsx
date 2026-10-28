import { Link } from 'react-router-dom'
import { useTranslation } from '../../../shared/lib/localization'
import { getAdminEquipmentErrorText } from './equipmentPresentation'
import AdminEquipmentOverview from './AdminEquipmentOverview'
import AdminEquipmentOptionsForm from './AdminEquipmentOptionsForm'
import AdminEquipmentCertificates from './AdminEquipmentCertificates'
import AdminEquipmentEvents from './AdminEquipmentEvents'
import AdminEquipmentPermissions from './AdminEquipmentPermissions'
import AdminEquipmentUserPicker from './AdminEquipmentUserPicker'
import AdminEquipmentPairing from './AdminEquipmentPairing'
import AdminEquipmentSensorPicker from './AdminEquipmentSensorPicker'

const TABS = [
  { id: 'overview', labelKey: 'adminEquipment.tabs.overview' },
  { id: 'options', labelKey: 'adminEquipment.tabs.options' },
  { id: 'certificates', labelKey: 'adminEquipment.tabs.certificates' },
  { id: 'events', labelKey: 'adminEquipment.tabs.events' },
  { id: 'permissions', labelKey: 'adminEquipment.tabs.permissions' },
  { id: 'paired', labelKey: 'adminEquipment.tabs.pairing' },
]

export default function AdminEquipmentDetailView({
  equipmentId,
  viewModel,
  tabsViewModel,
  permissionsViewModel,
  pairingViewModel,
}) {
  const { t } = useTranslation()

  const {
    selectedEquipment,
    activeTab,
    isDetailLoading,
    detailError,
    isOptionsSaving,
    changeTab,
  } = viewModel

  const equipmentTitle =
    selectedEquipment?.name || selectedEquipment?.uid || `#${equipmentId}`

  const errorText = getAdminEquipmentErrorText(
    detailError,
    'adminEquipmentDetailLoad',
    t,
  )

  const isSaving =
    isOptionsSaving ||
    permissionsViewModel.isPermissionsSaving ||
    pairingViewModel.isPairedSaving

  const isPickerOpen =
    permissionsViewModel.isUserPickerOpen || pairingViewModel.isSensorPickerOpen

  return (
    <section className="admin-equipment-page">
      <nav
        className="admin-equipment-page__breadcrumbs"
        aria-label={t('adminEquipment.title')}
      >
        <ol>
          <li>
            <Link to="/admin/equipment">{t('adminEquipment.title')}</Link>
          </li>

          <li aria-hidden="true">/</li>

          <li aria-current="page">{equipmentTitle}</li>
        </ol>
      </nav>

      <div
        className="admin-equipment-detail-page"
        aria-busy={isDetailLoading || isSaving}
      >
        <header className="admin-equipment-detail__header">
          <div>
            <h1>{equipmentTitle}</h1>

            {selectedEquipment?.uid &&
              selectedEquipment.uid !== equipmentTitle && (
                <p>{selectedEquipment.uid}</p>
              )}
          </div>
        </header>

        {errorText && (
          <div className="admin-equipment-page__error" role="alert">
            {errorText}
          </div>
        )}

        {isDetailLoading ? (
          <div className="admin-equipment-table__empty" role="status">
            {t('adminEquipment.states.detailLoading')}
          </div>
        ) : selectedEquipment ? (
          <>
            <nav
              className="admin-equipment-detail__tabs"
              aria-label={t('adminEquipment.modals.equipment')}
            >
              {TABS.map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  className={activeTab === tab.id ? 'is-active' : ''}
                  aria-pressed={activeTab === tab.id}
                  disabled={isSaving || isPickerOpen}
                  onClick={() => changeTab(tab.id)}
                >
                  {t(tab.labelKey)}
                </button>
              ))}
            </nav>

            {activeTab === 'overview' && (
              <AdminEquipmentOverview equipment={selectedEquipment} />
            )}

            {activeTab === 'options' && (
              <AdminEquipmentOptionsForm viewModel={viewModel} />
            )}

            {activeTab === 'certificates' && (
              <AdminEquipmentCertificates viewModel={tabsViewModel} />
            )}

            {activeTab === 'events' && (
              <AdminEquipmentEvents viewModel={tabsViewModel} />
            )}

            {activeTab === 'permissions' && (
              <AdminEquipmentPermissions viewModel={permissionsViewModel} />
            )}

            {activeTab === 'paired' && (
              <AdminEquipmentPairing viewModel={pairingViewModel} />
            )}

            <AdminEquipmentUserPicker viewModel={permissionsViewModel} />

            <AdminEquipmentSensorPicker viewModel={pairingViewModel} />
          </>
        ) : null}
      </div>
    </section>
  )
}
