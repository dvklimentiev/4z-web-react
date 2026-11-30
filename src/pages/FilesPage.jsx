import {
  FilesView,
  useFilesServices,
  useFilesViewModel,
} from '../features/files'

export default function FilesPage() {
  const services = useFilesServices()
  const viewModel = useFilesViewModel(services)

  return <FilesView viewModel={viewModel} />
}
