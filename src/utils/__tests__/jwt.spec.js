import { describe, expect, it } from 'vitest'

import { createMockJwt, decodeMockJwt, isTokenExpired } from '../jwt'

describe('mock jwt utilities', () => {
  it('creates and decodes a jwt-like token', () => {
    const token = createMockJwt({
      sub: 'u_admin',
      email: 'admin@course-blog.test',
      role: 'admin'
    })

    const payload = decodeMockJwt(token)

    expect(payload.email).toBe('admin@course-blog.test')
    expect(payload.role).toBe('admin')
  })

  it('detects expired tokens', () => {
    const token = createMockJwt({ sub: 'u_admin' }, -1)

    expect(isTokenExpired(token)).toBe(true)
  })
})
