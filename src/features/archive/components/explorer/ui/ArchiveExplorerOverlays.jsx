import DatasetContextMenu from '../../context-menu/ui/DatasetContextMenu'
import DatasetProfileModal from '../../profile-form/ui/DatasetProfileModal'

export default function ArchiveExplorerOverlays({ state, presenter }) {
  return (
    <>
      {state.isCreateOpen && (
        <DatasetProfileModal
          key={`create:${state.createParentDataset?.id ?? 'root'}`}
          parent={state.createParentDataset}
          title={
            state.createParentDataset
              ? `Новый набор в «${state.createParentDataset.name}»`
              : 'Новый набор данных'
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
