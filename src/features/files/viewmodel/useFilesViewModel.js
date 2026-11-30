import { useState } from 'react'
import usePermissionViewModel from '../../access/viewmodel/usePermissionViewModel'
import useFilesListViewModel from './useFilesListViewModel'
import useFileUploadViewModel from './useFileUploadViewModel'
import useFileRemoveViewModel from './useFileRemoveViewModel'

const allowedTabs = ['files', 'gallery']

export default function useFilesViewModel({ filesApi, permissionsApi }) {
  const [activeTab, setActiveTab] = useState('files')
  const [selection, setSelection] = useState(null)
  const [preview, setPreview] = useState(null)

  const access = usePermissionViewModel({
    permissionsApi,
    featureName: 'files.list',
  })

  const uploadPermission = usePermissionViewModel({
    permissionsApi,
    featureName: 'files.upload',
  })

  const removePermission = usePermissionViewModel({
    permissionsApi,
    featureName: 'files.delete',
  })

  const files = useFilesListViewModel({
    filesApi,
    enabled: access.isAllowed && activeTab === 'files',
  })

  const gallery = useFilesListViewModel({
    filesApi,
    category: 'image',
    enabled: access.isAllowed && activeTab === 'gallery',
    initialViewMode: 'grid',
  })

  const activeList = activeTab === 'files' ? files : gallery

  const selectedFile =
    access.isAllowed &&
    selection?.tab === activeTab &&
    selection.key === activeList.requestKey
      ? (activeList.items.find((file) => file.code === selection.code) ?? null)
      : null

  const imageItems = activeList.items.filter(
    (file) => file.category === 'image',
  )

  const viewer =
    access.isAllowed &&
    preview?.tab === activeTab &&
    preview.key === activeList.requestKey &&
    imageItems.some((file) => file.code === preview.code)
      ? {
          images: imageItems,
          initialCode: preview.code,
        }
      : null

  function openViewer() {
    if (selectedFile?.category !== 'image') return

    setPreview({
      tab: activeTab,
      key: activeList.requestKey,
      code: selectedFile.code,
    })
  }

  function closeViewer(code) {
    if (code) selectFile(code)

    setPreview(null)
  }

  function selectFile(code) {
    if (!access.isAllowed) return
    if (!activeList.items.some((file) => file.code === code)) return

    setSelection({
      tab: activeTab,
      key: activeList.requestKey,
      code,
    })
  }

  function closeFile() {
    setSelection(null)
    setPreview(null)
  }

  const canRemove = access.isAllowed && removePermission.isAllowed

  const remove = useFileRemoveViewModel({
    filesApi,
    canRemove,
    onPersisted() {
      closeFile()
      files.refreshFromStart()
      gallery.refreshFromStart()
    },
  })

  function openRemove() {
    remove.open(selectedFile)
  }

  const canUpload = access.isAllowed && uploadPermission.isAllowed

  const upload = useFileUploadViewModel({
    filesApi,
    canUpload,
    onPersisted() {
      files.refreshFromStart()
      gallery.refreshFromStart()
    },
  })

  function openUpload() {
    upload.open(activeTab === 'gallery')
  }

  function changeTab(tab) {
    if (!allowedTabs.includes(tab) || tab === activeTab) return

    setSelection(null)
    setActiveTab(tab)
    setPreview(null)
  }

  return {
    activeTab,
    changeTab,
    access,
    files,
    gallery,
    canUpload,
    upload,
    openUpload,
    selectedFile,
    selectFile,
    closeFile,
    viewer,
    openViewer,
    closeViewer,
    canRemove,
    remove,
    openRemove,
  }
}
