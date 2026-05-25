import axios from 'axios'

import { mockAdapter } from './mockAdapter'
import { clearSession, getToken } from '@/utils/authStorage'

export const http = axios.create({
  baseURL: '/api',
  timeout: 8000,
  adapter: mockAdapter
})

http.interceptors.request.use((config) => {
  const token = getToken()

  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

http.interceptors.response.use(
  (response) => {
    const payload = response.data

    if (payload?.code === 0) return payload.data

    return Promise.reject(new Error(payload?.message || '请求失败'))
  },
  (error) => {
    const status = error.response?.status
    const message = error.response?.data?.message || error.message || '网络异常'

    if (status === 401) {
      clearSession()
      window.dispatchEvent(new CustomEvent('course-blog:auth-expired'))
    }

    return Promise.reject(new Error(message))
  }
)
