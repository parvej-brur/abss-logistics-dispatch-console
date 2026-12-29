import { useState } from 'react'
import { Alert, AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import { useAuth } from '@/features/auth/AuthProvider'
import { signOutUser } from '@/features/auth/authService'
import { Outlet } from 'react-router'

export function AppLayout() {
  const authState = useAuth()
  const [logoutError, setLogoutError] = useState<string | null>(null)

  async function handleLogout() {
    setLogoutError(null)
    try {
      await signOutUser()
    } catch {
      setLogoutError('Unable to log out. Please try again.')
    }
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
      <AppBar
        component="header"
        color="inherit"
        elevation={0}
        position="static"
        sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
        <Toolbar sx={{ minHeight: 64, px: { xs: 2, sm: 3 } }}>
          <Box
            aria-hidden="true"
            sx={{
              display: 'grid',
              width: 34,
              height: 34,
              mr: 1.5,
              placeItems: 'center',
              borderRadius: 1,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              fontSize: '0.75rem',
              fontWeight: 750,
              letterSpacing: '0.04em',
            }}
          >
            A
          </Box>
          <Box>
            <Typography component="p" variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              ABSS
            </Typography>
            <Typography component="p" variant="caption" color="text.secondary">
              Logistics dispatch
            </Typography>
          </Box>
          {authState.status === 'authenticated' && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 'auto' }}>
              <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                {authState.user.email}
              </Typography>
              <Button color="inherit" onClick={handleLogout} size="small">
                Log out
              </Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flex: 1, width: '100%' }}>
        <Box sx={{ width: '100%', maxWidth: 1600, mx: 'auto', p: { xs: 2, sm: 3, lg: 4 } }}>
          {logoutError && <Alert severity="error" sx={{ mb: 2 }}>{logoutError}</Alert>}
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
