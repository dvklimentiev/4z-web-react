import { useEffect, useRef, useState } from 'react'
import FileUploadJSONEncoder, {
  FILE_UPLOAD_LIMITS,
} from '../model/coder/FileUploadJSONEncoder'

function splitUploadName(name) {
  const dot = name.lastIndexOf('.')

  if (dot <= 0 || dot === name.length - 1) {
    return { baseName: name, extension: '' }
  }

  return {
    baseName: name.slice(0, dot),
    extension: name.slice(dot),
  }
}

function isValidBaseName(value) {
  const name = value.trim()
  return Boolean(name) && name !== '.' && name !== '..' && !/[\\/]/.test(name)
}

export default function useFileUploadViewModel({
  filesApi,
  canUpload,
  onPersisted,
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [imagesOnly, setImagesOnly] = useState(false)
  const [rows, setRows] = useState([])
  const [isUploading, setIsUploading] = useState(false)

  const busyRef = useRef(false)
  const mountedRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  function open(onlyImages = false) {
    if (!canUpload || busyRef.current) return

    setImagesOnly(onlyImages)
    setRows([])
    setIsOpen(true)
  }

  function close() {
    if (!busyRef.current) setIsOpen(false)
  }

  function selectFiles(fileList) {
    if (busyRef.current) return

    const additions = Array.from(fileList ?? []).map((file) => {
      const row = {
        id: JSON.stringify([
          file.name,
          file.size,
          file.lastModified,
          file.type,
        ]),
        file,
        ...splitUploadName(file.name),
        status: 'ready',
        error: null,
      }

      try {
        FileUploadJSONEncoder.validate(file, { imagesOnly })
      } catch (error) {
        row.status = 'error'
        row.error = error
      }

      return row
    })

    setRows((current) => {
      const known = new Set(current.map((row) => row.id))

      const unique = additions.filter((row) => {
        if (known.has(row.id)) return false

        known.add(row.id)
        return true
      })

      return [...current, ...unique]
    })
  }

  function updateRow(id, changes) {
    if (!mountedRef.current) return

    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, ...changes } : row)),
    )
  }

  function changeBaseName(id, baseName) {
    if (busyRef.current) return

    setRows((current) =>
      current.map((row) =>
        row.id === id && row.status === 'ready' ? { ...row, baseName } : row,
      ),
    )
  }

  const pending = rows.filter((row) => row.status === 'ready')
  const readyCount = pending.filter((row) =>
    isValidBaseName(row.baseName),
  ).length
  const canSubmit =
    canUpload && !isUploading && readyCount > 0 && readyCount === pending.length

  async function submit() {
    if (!canSubmit || busyRef.current) return

    busyRef.current = true
    setIsUploading(true)

    let refreshNeeded = false

    try {
      for (const row of pending) {
        if (!mountedRef.current) break

        updateRow(row.id, { status: 'uploading', error: null })

        try {
          await filesApi.upload(row.file, {
            imagesOnly,
            name: row.baseName.trim() + row.extension,
          })
          refreshNeeded = true

          updateRow(row.id, { status: 'done' })
        } catch (error) {
          const uncertain = [
            'FILES_REQUEST_TIMEOUT',
            'FILE_UPLOAD_UNCONFIRMED',
          ].includes(error.code)

          if (uncertain) refreshNeeded = true

          updateRow(row.id, {
            status: uncertain ? 'unknown' : 'error',
            error,
          })
        }
      }
    } finally {
      busyRef.current = false

      if (mountedRef.current) {
        setIsUploading(false)

        if (refreshNeeded) onPersisted?.()
      }
    }
  }

  function removeFile(id) {
    if (busyRef.current) return

    setRows((current) =>
      current.filter(
        (row) => row.id !== id || !['ready', 'error'].includes(row.status),
      ),
    )
  }

  const totalSize = rows.reduce((sum, row) => sum + row.file.size, 0)

  return {
    isOpen,
    imagesOnly,
    rows: rows.map((row) => ({
      ...row,
      uploadName: row.baseName.trim() + row.extension,
      invalidName: row.status === 'ready' && !isValidBaseName(row.baseName),
    })),
    isUploading,
    limits: FILE_UPLOAD_LIMITS,
    completedCount: rows.filter((row) => row.status === 'done').length,
    canSubmit,
    changeBaseName,
    open,
    close,
    selectFiles,
    submit,
    removeFile,
    readyCount,
    totalSize,
  }
}
