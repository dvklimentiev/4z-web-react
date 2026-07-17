import SchemeContextMenu from '../../context-menu/ui/SchemeContextMenu'
import SchemeProfileModal from '../../profile-form/ui/SchemeProfileModal'

export default function SchemesExplorerOverlays({ state, presenter }) {
  async function handleContextAction(action, item) {
    const scheme = await presenter.handleContextAction(action, item)

    if (action !== 'remove' || !scheme) {
      return
    }

    const confirmed = window.confirm(
      `Удалить схему «${scheme.name}» и все её дочерние элементы?`,
    )

    if (confirmed) {
      await presenter.removeScheme(scheme)
    }
  }

  return (
    <>
      {state.isProfileOpen && state.selectedScheme && (
        <SchemeProfileModal
          key={state.selectedScheme.id}
          scheme={state.selectedScheme}
          onClose={() => presenter.closeProfile()}
          onSave={(profile) => presenter.updateProfile(profile)}
        />
      )}

      {state.isCreateOpen && (
        <SchemeProfileModal
          scheme={{
            name: '',
            description: '',
          }}
          title={
            state.createParentScheme
              ? `Новая схема в «${state.createParentScheme.name}»`
              : 'Новая схема'
          }
          onClose={() => presenter.closeCreate()}
          onSave={(profile) => presenter.createScheme(profile)}
        />
      )}

      {state.contextMenu && (
        <SchemeContextMenu
          menu={state.contextMenu}
          onClose={() => presenter.closeContextMenu()}
          onAction={handleContextAction}
        />
      )}
    </>
  )
}
