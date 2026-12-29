import { Box, CircularProgress } from '@mui/material'
import { Navigate } from 'react-router'
import type { ReactNode } from 'react'
import { paths } from '@/app/router/paths'
import { useAuth } from '@/features/auth/AuthProvider'
import type { Role } from '@/features/auth/types'

interface RequireRoleProps {
  role: Role
  children: ReactNode
}

function rolePath(role: Role) {
  return role === 'admin' ? paths.admin : paths.workspace
}

export function RequireRole({ role, children }: RequireRoleProps) {
  const authState = useAuth()

  if (authState.status === 'loading') {
    return (
      <Box sx={{ display: 'grid', minHeight: '50vh', placeItems: 'center' }}>
        <CircularProgress aria-label="Checking your session" size={28} />
      </Box>
    )
  }

  if (authState.status !== 'authenticated') {
    return <Navigate replace to={paths.login} state={{ reason: 'authentication-required' }} />
  }

  if (authState.user.role !== role) {
    return <Navigate replace to={rolePath(authState.user.role)} />
  }

  return children
}
