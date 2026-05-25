import { readJson, removeItem, writeJson } from './storage'

const TOKEN_KEY = 'course-blog.auth.token'
const USER_KEY = 'course-blog.auth.user'

export function getToken() {
  return readJson(TOKEN_KEY, '')
}

export function getStoredUser() {
  return readJson(USER_KEY, null)
}

export function persistSession(token, user) {
  writeJson(TOKEN_KEY, token)
  writeJson(USER_KEY, user)
}

export function clearSession() {
  removeItem(TOKEN_KEY)
  removeItem(USER_KEY)
}
