import { http } from './http'

export const categoriesApi = {
  list() {
    return http.get('/categories')
  },
  create(payload) {
    return http.post('/categories', payload)
  },
  update(id, payload) {
    return http.put(`/categories/${id}`, payload)
  },
  remove(id) {
    return http.delete(`/categories/${id}`)
  }
}
