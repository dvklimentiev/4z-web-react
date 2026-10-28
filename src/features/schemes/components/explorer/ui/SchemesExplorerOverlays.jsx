import SchemeContextMenu from '../../context-menu/ui/SchemeContextMenu'
import SchemeProfileModal from '../../profile-form/ui/SchemeProfileModal'
import { useTranslation } from '../../../../../shared/lib/localization'

export default function SchemesExplorerOverlays({
  state,
  presenter,
  schemeWidget,
  permissions,
}) {
  const { t } = useTranslation()
  async function handleContextAction(action, item) {
    if (action === 'toggle-widget') {
      presenter.closeContextMenu()

      if (item) {
        schemeWidget?.toggleScheme(item.id)
      }

      return
    }

    const scheme = await presenter.handleContextAction(action, item)

    if (action !== 'remove' || !scheme) {
      return
    }

    const confirmed = window.confirm(
      t('schemes.confirmations.removeWithChildren', {
        name: scheme.name,
      }),
    )
    if (confirmed) {
      await presenter.removeScheme(scheme)
    }
  }

  return (
    <>
      {permissions.canUpdate && state.isProfileOpen && state.selectedScheme && (
        <SchemeProfileModal
          key={state.selectedScheme.id}
          scheme={state.selectedScheme}
          onClose={() => presenter.closeProfile()}
          onSave={(profile) => presenter.updateProfile(profile)}
        />
      )}

      {permissions.canCreate && state.isCreateOpen && (
        <SchemeProfileModal
          scheme={{
            name: '',
            description: '',
          }}
          title={
            state.createParentScheme
              ? t('schemes.profileForm.createInTitle', {
                  name: state.createParentScheme.name,
                })
              : t('schemes.profileForm.createTitle')
          }
          onClose={() => presenter.closeCreate()}
          onSave={(profile) => presenter.createScheme(profile)}
        />
      )}

      {state.contextMenu && (
        <SchemeContextMenu
          menu={state.contextMenu}
          permissions={permissions}
          isWidgetAvailable={Boolean(schemeWidget?.isAvailable)}
          isInWidget={Boolean(
            state.contextMenu.item &&
            schemeWidget?.isSchemeSelected(state.contextMenu.item.id),
          )}
          onClose={() => presenter.closeContextMenu()}
          onAction={handleContextAction}
        />
      )}
    </>
  )
}
