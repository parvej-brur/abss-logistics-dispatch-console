import type { ReactNode } from 'react'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { Provider } from 'react-redux'
import { store } from '@/app/store/store'
import { theme } from '@/app/theme/theme'
import { AuthProvider } from '@/features/auth/AuthProvider'
import { ShipmentBootstrap } from '@/features/shipments/ShipmentBootstrap'

interface AppProvidersProps {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
          <ShipmentBootstrap />
          {children}
        </AuthProvider>
      </ThemeProvider>
    </Provider>
  )
}
