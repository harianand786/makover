/**
 * Inquiry API service
 */
import adminApi from './adminApi'

export const inquiryService = {
  getAll: (params) => adminApi.get('/inquiries', { params }),
  getOne: (id) => adminApi.get(`/inquiries/${id}`),
  updateStatus: (id, status) => adminApi.patch(`/inquiries/${id}/status`, { status }),
  bulkDelete: (ids) => adminApi.delete('/inquiries', { data: { ids } }),
  exportCsv: () => adminApi.get('/inquiries/export', { responseType: 'blob' }),
}
