import useFileDetailsViewModel from '../viewmodel/useFileDetailsViewModel'
import FileDetailsView from './FileDetailsView'

export default function FileDetailsPanel({
  file,
  onClose,
  onPreview,
  canRemove,
  onRemove,
}) {
  const viewModel = useFileDetailsViewModel({
    file,
    onClose,
    onPreview,
    canRemove,
    onRemove,
  })

  return <FileDetailsView viewModel={viewModel} />
}
