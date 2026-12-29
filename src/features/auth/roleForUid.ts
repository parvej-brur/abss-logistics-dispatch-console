import type { Role } from '@/features/auth/types'

export function roleForUid(uid: string, adminUid: string, driverUid: string): Role | null {
  if (uid === adminUid) return 'admin'
  if (uid === driverUid) return 'user'
  return null
}
