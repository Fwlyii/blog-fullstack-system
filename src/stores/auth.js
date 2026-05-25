import { defineStore } from 'pinia'

import { authApi } from '@/api/auth'
import { clearSession, getStoredUser, getToken, persistSession } from '@/utils/authStorage'
import { isTokenExpired } from '@/utils/jwt'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: getToken(),
    user: getStoredUser(),
    loading: false,
    error: ''
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token && !isTokenExpired(state.token)),
    displayName: (state) => state.user?.name || 'Admin'
  },
  actions: {
    async login(credentials) {
      this.loading = true
      this.error = ''

      try {
        const { token, user } = await authApi.login(credentials)
        this.token = token
        this.user = user
        persistSession(token, user)

        return user
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    async ensureSession() {
      if (!this.token || isTokenExpired(this.token)) {
        this.logout()
        return false
      }

      if (this.user) return true

      try {
        this.user = await authApi.me()
        persistSession(this.token, this.user)
        return true
      } catch {
        this.logout()
        return false
      }
    },
    logout() {
      this.token = ''
      this.user = null
      this.error = ''
      clearSession()
    }
  }
})
