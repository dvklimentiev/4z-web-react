import { useId } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import { getUserId } from '../model/equipmentHelpers'
import {
  formatUserName,
  getAdminEquipmentErrorText,
} from './equipmentPresentation'

export default function AdminEquipmentUserPicker({ viewModel }) {
  const { t } = useTranslation()
  const titleId = useId()

  const {
    isUserPickerOpen,
    userPickerSearch,
    selectedPermissionUserIds,
    filteredAvailableUsers,
    permissionsError,
    isPermissionsLoading,
    isUsersLoading,
    isPermissionsSaving,
    canAddUsers,
    closeUserPicker,
    changeUserPickerSearch,
    togglePickerUser,
    addSelectedPermissions,
  } = viewModel

  const isLoading = isPermissionsLoading || isUsersLoading

  const errorText = getAdminEquipmentErrorText(
    permissionsError,
    'adminEquipmentPermissionsAdd',
    t,
  )

  if (!isUserPickerOpen) return null

  return (
    <div className="admin-equipment-picker-modal">
      <div
        className="admin-equipment-picker-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-busy={isLoading || isPermissionsSaving}
      >
        <div className="admin-equipment-picker-modal__header">
          <div>
            <h3 id={titleId}>{t('adminEquipment.permissions.picker.title')}</h3>
            <p>
              {t('adminEquipment.picker.selected', {
                count: selectedPermissionUserIds.length,
              })}
            </p>
          </div>

          <button
            type="button"
            onClick={closeUserPicker}
            disabled={isPermissionsSaving}
          >
            {t('common.actions.close')}
          </button>
        </div>

        {errorText && (
          <div className="admin-equipment-page__error" role="alert">
            {errorText}
          </div>
        )}

        <input
          className="admin-equipment-picker-modal__search"
          value={userPickerSearch}
          onChange={(event) => changeUserPickerSearch(event.target.value)}
          placeholder={t('adminEquipment.permissions.picker.searchPlaceholder')}
          aria-label={t('adminEquipment.permissions.picker.searchPlaceholder')}
          disabled={isLoading || isPermissionsSaving}
        />

        <div className="admin-equipment-picker-modal__list">
          {isLoading ? (
            <div className="admin-equipment-table__empty" role="status">
              {t('adminEquipment.permissions.picker.loading')}
            </div>
          ) : filteredAvailableUsers.length ? (
            filteredAvailableUsers.map((user) => {
              const userId = getUserId(user)
              const isSelected = selectedPermissionUserIds.includes(
                String(userId),
              )

              return (
                <label
                  className="admin-equipment-picker-modal__item"
                  key={userId}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => togglePickerUser(userId)}
                    disabled={isPermissionsSaving || !canAddUsers}
                  />

                  <span>
                    <strong>{formatUserName(user, t)}</strong>
                    <small>
                      {[user.email, user.phone].filter(Boolean).join(' · ') ||
                        '-'}
                    </small>
                  </span>
                </label>
              )
            })
          ) : !errorText ? (
            <div className="admin-equipment-table__empty">
              {t('adminEquipment.permissions.picker.empty')}
            </div>
          ) : null}
        </div>

        <div className="admin-equipment-picker-modal__actions">
          <button
            type="button"
            onClick={closeUserPicker}
            disabled={isPermissionsSaving}
          >
            {t('common.actions.cancel')}
          </button>

          <button
            type="button"
            disabled={
              !canAddUsers ||
              !selectedPermissionUserIds.length ||
              isLoading ||
              isPermissionsSaving
            }
            onClick={addSelectedPermissions}
          >
            {isPermissionsSaving
              ? t('adminEquipment.picker.adding')
              : t('common.actions.add')}
          </button>
        </div>
      </div>
    </div>
  )
}
