import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { toAuthenticatedUser } from '@/features/auth/authService'
import type { AuthenticatedUser } from '@/features/auth/types'

type AuthState =
  | { status: 'loading'; user: null }
  | { status: 'unauthenticated'; user: null }
  | { status: 'unauthorized'; user: null }
  | { status: 'authenticated'; user: AuthenticatedUser }

interface AuthContextValue {
  state: AuthState
}

const AuthContext = createContext<AuthContextValue | null>(null)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({ status: 'loading', user: null })

  useEffect(() => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser) {
        setState({ status: 'unauthenticated', user: null })
        return
      }

      const user = toAuthenticatedUser(firebaseUser)
      setState(user ? { status: 'authenticated', user } : { status: 'unauthorized', user: null })
    }, () => {
      setState({ status: 'unauthenticated', user: null })
    })
  }, [])

  return <AuthContext.Provider value={{ state }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context.state
}
