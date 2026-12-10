import { useEffect, useRef, useState } from 'react'
import usePermissionViewModel from '../../access/viewmodel/usePermissionViewModel'
import useFilesListViewModel from './useFilesListViewModel'
import { getFileUrl } from '../model/service/fileActions'
import useFileUploadViewModel from './useFileUploadViewModel'

export default function useFilePickerViewModel({
  filesApi,
  permissionsApi,
  category = 'image',
  onSelect,
  onClose,
}) {
  const [selection, setSelection] = useState(null)
  const [error, setError] = useState(null)
  const [isSelecting, setIsSelecting] = useState(false)

  const busyRef = useRef(false)
  const mountedRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  const access = usePermissionViewModel({
    permissionsApi,
    featureName: 'files.list',
  })

  const uploadPermission = usePermissionViewModel({
    permissionsApi,
    featureName: 'files.upload',
  })

  const list = useFilesListViewModel({
    filesApi,
    category,
    enabled: access.isAllowed,
    initialViewMode: category === 'image' ? 'grid' : 'list',
  })

  const canUpload = access.isAllowed && uploadPermission.isAllowed

  const upload = useFileUploadViewModel({
    filesApi,
    canUpload,
    onPersisted() {
      setSelection(null)
      setError(null)

      // Сбрасываем поиск и фильтры, чтобы показать загруженные файлы.
      list.resetFilters()
    },
  })

  function openUpload() {
    if (busyRef.current) return

    upload.open(category === 'image')
  }

  const selectedFile =
    selection?.key === list.requestKey
      ? (list.items.find((file) => file.code === selection.code) ?? null)
      : null

  const canConfirm = Boolean(
    access.isAllowed &&
    selectedFile &&
    getFileUrl(selectedFile) &&
    !isSelecting &&
    !upload.isOpen &&
    typeof onSelect === 'function',
  )

  function selectFile(code) {
    if (!access.isAllowed || busyRef.current) return

    const file = list.items.find((item) => item.code === code)

    if (!file || (category !== null && file.category !== category)) return

    setSelection({
      key: list.requestKey,
      code,
    })

    setError(null)
  }

  async function confirm() {
    if (!canConfirm || busyRef.current) return

    busyRef.current = true
    setIsSelecting(true)
    setError(null)

    try {
      await onSelect(selectedFile)

      if (mountedRef.current) onClose?.()
    } catch (requestError) {
      if (mountedRef.current) setError(requestError)
    } finally {
      busyRef.current = false

      if (mountedRef.current) setIsSelecting(false)
    }
  }

  function cancel() {
    if (upload.isOpen) {
      upload.close()
      return
    }

    if (!busyRef.current) onClose?.()
  }

  return {
    category,
    access,
    list,
    selectedFile,
    error,
    isSelecting,
    canConfirm,
    selectFile,
    confirm,
    cancel,
    canUpload,
    upload,
    openUpload,
  }
}
