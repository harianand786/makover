/**
 * Quotation API service
 */
import adminApi from './adminApi'

export const quotationService = {
  getAll: (params) => adminApi.get('/quotations', { params }),
  getOne: (id) => adminApi.get(`/quotations/${id}`),
  create: (data) => adminApi.post('/quotations', data),
  update: (id, data) => adminApi.put(`/quotations/${id}`, data),
  delete: (id) => adminApi.delete(`/quotations/${id}`),
  sendEmail: (id) => adminApi.post(`/quotations/${id}/send-email`),
  downloadPdf: (id) => adminApi.get(`/quotations/${id}/pdf`, { responseType: 'blob' }),
}
