import DatasetContextMenu from '../../context-menu/ui/DatasetContextMenu'
import DatasetProfileModal from '../../profile-form/ui/DatasetProfileModal'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function ArchiveExplorerOverlays({ state, presenter }) {
  const { t } = useTranslation()
  return (
    <>
      {state.isCreateOpen && (
        <DatasetProfileModal
          key={`create:${state.createParentDataset?.id ?? 'root'}`}
          parent={state.createParentDataset}
          title={
            state.createParentDataset
              ? t('archive.profileForm.createInTitle', {
                  name: state.createParentDataset.name,
                })
              : t('archive.contextMenu.create')
          }
          onClose={() => presenter.closeCreate()}
          onSave={(profile) => presenter.createDataset(profile)}
        />
      )}

      {state.isProfileOpen && state.profileDataset && (
        <DatasetProfileModal
          key={`profile:${state.profileDataset.id}`}
          dataset={state.profileDataset}
          onClose={() => presenter.closeProfile()}
          onSave={(profile) => presenter.updateProfile(profile)}
        />
      )}

      {state.contextMenu && (
        <DatasetContextMenu
          menu={state.contextMenu}
          onClose={() => presenter.closeContextMenu()}
          onAction={(action, item) =>
            presenter.handleContextAction(action, item)
          }
        />
      )}
    </>
  )
}
