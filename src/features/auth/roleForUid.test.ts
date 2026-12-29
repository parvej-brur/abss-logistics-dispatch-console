import { describe, expect, it } from 'vitest'
import { roleForUid } from '@/features/auth/roleForUid'

describe('roleForUid', () => {
  it('maps the configured Admin UID to admin', () => {
    expect(roleForUid('admin-uid', 'admin-uid', 'driver-uid')).toBe('admin')
  })

  it('maps the configured Driver UID to user', () => {
    expect(roleForUid('driver-uid', 'admin-uid', 'driver-uid')).toBe('user')
  })

  it('does not grant a role to an unconfigured UID', () => {
    expect(roleForUid('other-uid', 'admin-uid', 'driver-uid')).toBeNull()
  })
})
