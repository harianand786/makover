/**
 * Events API service
 */
import adminApi from './adminApi'

export const eventService = {
  getAll: (params) => adminApi.get('/events', { params }),
  getOne: (id) => adminApi.get(`/events/${id}`),
  create: (data) => adminApi.post('/events', data),
  update: (id, data) => adminApi.put(`/events/${id}`, data),
  delete: (id) => adminApi.delete(`/events/${id}`),
}
