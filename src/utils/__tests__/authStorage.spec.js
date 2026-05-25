import { afterEach, describe, expect, it } from 'vitest'

import { clearSession, getStoredUser, getToken, persistSession } from '../authStorage'

describe('auth storage', () => {
  afterEach(() => {
    clearSession()
  })

  it('saves and reads login session data', () => {
    const user = {
      id: 'u_admin',
      name: '课程博客管理员',
      email: 'admin@course-blog.test'
    }

    persistSession('token-value', user)

    expect(getToken()).toBe('token-value')
    expect(getStoredUser()).toEqual(user)
  })

  it('clears login session data', () => {
    persistSession('token-value', { id: 'u_admin' })
    clearSession()

    expect(getToken()).toBe('')
    expect(getStoredUser()).toBeNull()
  })
})
