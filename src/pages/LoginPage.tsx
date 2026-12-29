import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Card, CardContent, Divider, Stack, TextField, Typography } from '@mui/material'
import { Navigate } from 'react-router'
import { env } from '@/config/env'
import { useAuth } from '@/features/auth/AuthProvider'
import { signIn } from '@/features/auth/authService'
import { paths } from '@/app/router/paths'
import type { Role } from '@/features/auth/types'

function rolePath(role: Role) {
  return role === 'admin' ? paths.admin : paths.workspace
}

function getSignInMessage(error: unknown) {
  const code = (error as { code?: string })?.code
  if (code === 'auth/invalid-credential' || code === 'auth/user-not-found' || code === 'auth/wrong-password') {
    return 'Email or password is incorrect.'
  }
  if (code === 'auth/too-many-requests') return 'Too many attempts. Please wait and try again.'
  if (code === 'auth/network-request-failed') return 'Could not connect to Firebase. Check your connection and try again.'
  return 'Unable to sign in right now. Please try again.'
}

export default function LoginPage() {
  const authState = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const adminDemoReady = Boolean(env.adminDemoPassword)
  const driverDemoReady = Boolean(env.driverDemoPassword)
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

  if (authState.status === 'authenticated') {
    return <Navigate replace to={rolePath(authState.user.role)} />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      await signIn(email.trim(), password)
    } catch (signInError) {
      setError(getSignInMessage(signInError))
    } finally {
      setIsSubmitting(false)
    }
  }

  function fillDemo(role: Role) {
    setEmail(role === 'admin' ? env.adminEmail : env.driverEmail)
    setPassword(role === 'admin' ? env.adminDemoPassword ?? '' : env.driverDemoPassword ?? '')
    setError(null)
  }

  return (
    <Box sx={{ display: 'grid', minHeight: 'min(720px, calc(100vh - 160px))', placeItems: 'center' }}>
      <Card variant="outlined" sx={{ width: '100%', maxWidth: 440 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack spacing={2.5}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <Box
                component="img"
                src="/brand/abss-login-lockup.svg"
                alt="ABSS Route Dispatch — Logistics and Delivery Console"
                sx={{ display: 'block', width: 190, maxWidth: '100%', height: 'auto', mb: 2.5, mx: 'auto' }}
              />
              <Typography component="h1" variant="h1" sx={{ fontSize: '1.75rem' }}>
                Sign in
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.75 }}>
                Use your ABSS logistics account to continue.
              </Typography>
            </Box>

            {authState.status === 'unauthorized' && (
              <Alert severity="warning">This account does not have an assigned Admin or Driver role.</Alert>
            )}
            {error && <Alert severity="error">{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={2}>
                <TextField
                  autoComplete="username"
                  autoFocus
                  fullWidth
                  id="email"
                  label="Email address"
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  type="email"
                  value={email}
                  error={Boolean(email) && !emailIsValid}
                  helperText={Boolean(email) && !emailIsValid ? 'Enter a valid email address.' : ' '}
                />
                <TextField
                  autoComplete="current-password"
                  fullWidth
                  id="password"
                  label="Password"
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type="password"
                  value={password}
                />
                <Button disabled={isSubmitting || !emailIsValid || !password} fullWidth type="submit" variant="contained">
                  {isSubmitting ? 'Signing in…' : 'Sign in'}
                </Button>
              </Stack>
            </Box>

            {(adminDemoReady || driverDemoReady) && (
              <>
                <Divider />
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                  {adminDemoReady && (
                    <Button fullWidth onClick={() => fillDemo('admin')} variant="outlined">
                      Fill Admin demo credentials
                    </Button>
                  )}
                  {driverDemoReady && (
                    <Button fullWidth onClick={() => fillDemo('user')} variant="outlined">
                      Fill Driver demo credentials
                    </Button>
                  )}
                </Stack>
              </>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}
