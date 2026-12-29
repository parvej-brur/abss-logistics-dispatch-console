export type Role = 'admin' | 'user'

export interface AuthenticatedUser {
  uid: string
  email: string | null
  role: Role
}
