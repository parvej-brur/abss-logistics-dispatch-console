import { Box } from '@mui/material'
import { Outlet } from 'react-router'

export function AppLayout() {
  return (
    <Box component="main" sx={{ minHeight: '100vh', p: { xs: 2, sm: 3 } }}>
      <Outlet />
    </Box>
  )
}
