import { useRef, useState } from 'react'
import {
  createEquipmentForm,
  formatDateForServer,
} from '../model/equipmentForms'
import { createAdminEquipmentErrorResult } from '../model/equipmentHelpers'
import { generateUuid } from '../../../shared/lib/uuid'

const FORM_FIELDS = ['model', 'date_made', 'date_distrib']

export default function useAdminEquipmentCreateViewModel({ api, unitId }) {
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [createForm, setCreateForm] = useState(createEquipmentForm)
  const [isCreating, setIsCreating] = useState(false)
  const [createError, setCreateError] = useState(null)

  const busyRef = useRef(false)

  function openCreateModal() {
    if (busyRef.current) return

    setCreateForm(createEquipmentForm())
    setCreateError(null)
    setIsCreateOpen(true)
  }

  function closeCreateModal() {
    if (busyRef.current) return

    setIsCreateOpen(false)
    setCreateError(null)
  }

  function changeCreateField(name, value) {
    if (busyRef.current || !FORM_FIELDS.includes(name)) return

    setCreateForm((current) => ({
      ...current,
      [name]: value,
    }))

    setCreateError(null)
  }

  function generateCreateUid() {
    if (busyRef.current) return

    const uid = generateUuid()

    setCreateForm((current) => {
      if (current.uid) return current

      return {
        ...current,
        uid,
      }
    })

    setCreateError(null)
  }

  async function submitCreate() {
    if (busyRef.current) return false

    const uid = createForm.uid.trim()

    if (!unitId) {
      setCreateError(
        createAdminEquipmentErrorResult('adminEquipmentOrganizationNotFound'),
      )
      return false
    }

    if (!uid) {
      setCreateError(
        createAdminEquipmentErrorResult('adminEquipmentSerialNumberRequired'),
      )
      return false
    }

    if (!createForm.model || createForm.model === 'all') {
      setCreateError(
        createAdminEquipmentErrorResult('adminEquipmentModelRequired'),
      )
      return false
    }

    if (!createForm.date_made) {
      setCreateError(
        createAdminEquipmentErrorResult(
          'adminEquipmentManufactureDateRequired',
        ),
      )
      return false
    }

    const data = {
      uid,
      unit: unitId,
      model: createForm.model,
      date_made: formatDateForServer(createForm.date_made),
      date_distrib: formatDateForServer(createForm.date_distrib),
    }

    busyRef.current = true
    setIsCreating(true)
    setCreateError(null)

    try {
      await api.checkAdminEquipment(uid)
      await api.createAdminEquipment(data)

      setIsCreateOpen(false)
      setCreateForm(createEquipmentForm())

      return true
    } catch (error) {
      setCreateError(error)
      return false
    } finally {
      busyRef.current = false
      setIsCreating(false)
    }
  }

  return {
    isCreateOpen,
    createForm,
    isCreating,
    createError,

    openCreateModal,
    closeCreateModal,
    changeCreateField,
    generateCreateUid,
    submitCreate,
  }
}
