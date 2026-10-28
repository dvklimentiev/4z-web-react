import Modal from '../../../shared/ui/modal/Modal'
import { useTranslation } from '../../../shared/lib/localization'
import RoleFormView from './RoleFormView'

export default function RoleFormModalView({ isOpen, viewModel }) {
  const { t } = useTranslation()

  return (
    <Modal
      isOpen={isOpen}
      title={t('accessRoles.form.createTitle')}
      onClose={viewModel.isSaving ? undefined : viewModel.cancel}
      showDefaultAction={false}
      size="lg"
      overlayClassName="access-role-modal access-role-create-modal"
    >
      <RoleFormView viewModel={viewModel} />
    </Modal>
  )
}
