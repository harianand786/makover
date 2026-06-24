/**
 * Gallery API service
 */
import adminApi from './adminApi'

export const galleryService = {
  getAll: (params) => adminApi.get('/gallery', { params }),
  upload: (formData) =>
    adminApi.post('/gallery', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, data) => adminApi.put(`/gallery/${id}`, data),
  delete: (id) => adminApi.delete(`/gallery/${id}`),
  reorder: (ids) => adminApi.post('/gallery/reorder', { ids }),
}
