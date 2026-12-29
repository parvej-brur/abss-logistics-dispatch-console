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
        elevation={0}
        position="static"
        sx={{ bgcolor: '#142b44', color: 'common.white', borderBottom: 1, borderColor: 'rgba(255,255,255,0.12)' }}
      >
        <Toolbar sx={{ minHeight: 64, px: { xs: 2, sm: 3 } }}>
          <Box
            component="img"
            src="/brand/abss-app-mark.svg"
            alt="ABSS Route Dispatch"
            sx={{
              display: { xs: 'block', sm: 'none' },
              width: 36,
              height: 36,
            }}
          />
          <Box
            component="img"
            src="/brand/abss-header-lockup.svg"
            alt="ABSS Route Dispatch"
            sx={{ display: { xs: 'none', sm: 'block' }, width: 190, height: 'auto' }}
          />
          {authState.status === 'authenticated' && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 'auto' }}>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.76)', display: { xs: 'none', sm: 'block' } }}>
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
