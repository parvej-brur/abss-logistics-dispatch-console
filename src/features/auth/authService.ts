import { signInWithEmailAndPassword, signOut, type User } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { env } from '@/config/env'
import { roleForUid } from '@/features/auth/roleForUid'
import type { AuthenticatedUser, Role } from '@/features/auth/types'

export function getRoleForUid(uid: string): Role | null {
  return roleForUid(uid, env.adminUid, env.driverUid)
}

export function toAuthenticatedUser(user: User): AuthenticatedUser | null {
  const role = getRoleForUid(user.uid)
  if (!role) return null

  return { uid: user.uid, email: user.email, role }
}

export function signIn(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password)
}

export function signOutUser() {
  return signOut(auth)
}
