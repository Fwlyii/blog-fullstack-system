function toBase64Url(value) {
  const json = typeof value === 'string' ? value : JSON.stringify(value)
  const encoded = btoa(unescape(encodeURIComponent(json)))

  return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function fromBase64Url(value) {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(value.length / 4) * 4, '=')
  const decoded = decodeURIComponent(escape(atob(padded)))

  return JSON.parse(decoded)
}

export function createMockJwt(payload, expiresInSeconds = 60 * 60 * 8) {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  }
  const now = Math.floor(Date.now() / 1000)
  const body = {
    ...payload,
    iat: now,
    exp: now + expiresInSeconds
  }
  const signature = toBase64Url({
    iss: 'course-blog-local-api',
    sub: body.sub,
    exp: body.exp
  }).slice(0, 36)

  return `${toBase64Url(header)}.${toBase64Url(body)}.${signature}`
}

export function decodeMockJwt(token) {
  if (!token || typeof token !== 'string') return null

  const [, payload] = token.split('.')

  if (!payload) return null

  try {
    return fromBase64Url(payload)
  } catch {
    return null
  }
}

export function isTokenExpired(token, now = Date.now()) {
  const payload = decodeMockJwt(token)

  if (!payload?.exp) return true

  return payload.exp * 1000 <= now
}
