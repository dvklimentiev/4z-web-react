import { useTranslation } from '../../../shared/lib/localization'
import { getPermissionUserId, getUserId } from '../model/equipmentHelpers'
import {
  formatUserName,
  formatValue,
  getAdminEquipmentErrorText,
} from './equipmentPresentation'

export default function AdminEquipmentPermissions({ viewModel }) {
  const { t } = useTranslation()

  const {
    permissions,
    users,
    permissionsError,
    isPermissionsLoading,
    isPermissionsSaving,
    isUsersLoading,
    isAllAllowed,
    canAddUsers,
    canToggleAllPermissions,
    openUserPicker,
    removePermission,
    toggleAllPermissions,
  } = viewModel

  const errorText = getAdminEquipmentErrorText(
    permissionsError,
    'adminEquipmentPermissionsLoad',
    t,
  )

  return (
    <div
      className="admin-equipment-permissions"
      aria-busy={isPermissionsLoading || isPermissionsSaving}
    >
      <div className="admin-equipment-permissions__toolbar">
        <label className="admin-equipment-permissions__all">
          <input
            type="checkbox"
            checked={isAllAllowed}
            disabled={
              !canToggleAllPermissions ||
              isPermissionsLoading ||
              isPermissionsSaving ||
              isUsersLoading
            }
            onChange={(event) => toggleAllPermissions(event.target.checked)}
          />
          <span>{t('adminEquipment.permissions.allUsers')}</span>
        </label>

        <button
          type="button"
          className="admin-equipment-permissions__add"
          disabled={
            !canAddUsers ||
            isPermissionsLoading ||
            isPermissionsSaving ||
            isUsersLoading
          }
          onClick={openUserPicker}
        >
          {isUsersLoading
            ? t('adminEquipment.permissions.states.usersLoading')
            : t('adminEquipment.permissions.addUsers')}
        </button>
      </div>

      {errorText && (
        <div className="admin-equipment-page__error" role="alert">
          {errorText}
        </div>
      )}

      {isPermissionsLoading ? (
        <div className="admin-equipment-table__empty" role="status">
          {t('adminEquipment.permissions.states.loading')}
        </div>
      ) : permissions.length ? (
        <div className="admin-equipment-permissions__table">
          {permissions.map((permission) => {
            const userId = getPermissionUserId(permission)

            const user =
              users.find(
                (item) => String(getUserId(item)) === String(userId),
              ) || permission

            return (
              <div className="admin-equipment-permissions__row" key={userId}>
                <strong>{formatUserName(user, t)}</strong>
                <span>{formatValue(user.email)}</span>
                <span>{formatValue(user.phone)}</span>

                <button
                  type="button"
                  disabled={isPermissionsSaving || !userId}
                  onClick={() => removePermission(userId)}
                >
                  {t('adminEquipment.permissions.actions.remove')}
                </button>
              </div>
            )
          })}
        </div>
      ) : !errorText ? (
        <div className="admin-equipment-table__empty">
          {t('adminEquipment.permissions.states.empty')}
        </div>
      ) : null}
    </div>
  )
}
