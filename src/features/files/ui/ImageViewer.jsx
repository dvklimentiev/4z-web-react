import useImageViewerViewModel from '../viewmodel/useImageViewerViewModel'
import ImageViewerView from './ImageViewerView'

export default function ImageViewer({ images, initialCode, onClose }) {
  const viewModel = useImageViewerViewModel({
    images,
    initialCode,
    onClose,
  })

  return <ImageViewerView viewModel={viewModel} />
}
