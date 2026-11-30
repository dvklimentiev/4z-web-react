import useFilePickerViewModel from '../viewmodel/useFilePickerViewModel'
import FilePickerView from './FilePickerView'

export default function FilePickerModal({
  filesApi,
  permissionsApi,
  category = 'image',
  onSelect,
  onClose,
}) {
  const viewModel = useFilePickerViewModel({
    filesApi,
    permissionsApi,
    category,
    onSelect,
    onClose,
  })

  return <FilePickerView viewModel={viewModel} />
}
