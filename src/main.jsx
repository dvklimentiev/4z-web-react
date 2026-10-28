import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import './index.css'
import { migrateSystemState } from './shared/lib/systemState'
import ApplicationLocalizationProvider from './app/providers/ApplicationLocalizationProvider'
import { applyTheme } from './shared/lib/theme'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

const initialSystemState = migrateSystemState()

applyTheme(initialSystemState.layout.theme)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ApplicationLocalizationProvider>
        <RouterProvider router={router} />
      </ApplicationLocalizationProvider>
    </QueryClientProvider>
  </StrictMode>,
)
