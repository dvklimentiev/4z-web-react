import { useRef, useState } from 'react'
import {
  getFileUrl,
  copyFileLink,
  downloadFile,
} from '../model/service/fileActions'

export default function useFileDetailsViewModel({
  file,
  onClose,
  onPreview,
  canRemove,
  onRemove,
}) {
  const [copyStatus, setCopyStatus] = useState('idle')
  const [downloadStatus, setDownloadStatus] = useState('idle')

  const copyBusy = useRef(false)
  const downloadBusy = useRef(false)

  async function copyLink() {
    if (copyBusy.current) return

    copyBusy.current = true
    setCopyStatus('copying')

    try {
      await copyFileLink(file)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    } finally {
      copyBusy.current = false
    }
  }

  async function download() {
    if (downloadBusy.current) return

    downloadBusy.current = true
    setDownloadStatus('downloading')

    try {
      await downloadFile(file)
      setDownloadStatus('idle')
    } catch {
      setDownloadStatus('error')
    } finally {
      downloadBusy.current = false
    }
  }

  return {
    file,
    url: getFileUrl(file),
    copyStatus,
    downloadStatus,
    copyLink,
    download,
    close: onClose,
    openViewer: onPreview,
    canRemove,
    requestRemove: onRemove,
  }
}
