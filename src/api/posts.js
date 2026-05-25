import { http } from './http'

export const postsApi = {
  list(params = {}) {
    return http.get('/posts', { params })
  },
  detail(slugOrId) {
    return http.get(`/posts/${slugOrId}`)
  },
  create(payload) {
    return http.post('/posts', payload)
  },
  update(id, payload) {
    return http.put(`/posts/${id}`, payload)
  },
  remove(id) {
    return http.delete(`/posts/${id}`)
  }
}
