import { AppBar, Box, Toolbar, Typography } from '@mui/material'
import { Outlet } from 'react-router'

export function AppLayout() {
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
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flex: 1, width: '100%' }}>
        <Box sx={{ width: '100%', maxWidth: 1600, mx: 'auto', p: { xs: 2, sm: 3, lg: 4 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
