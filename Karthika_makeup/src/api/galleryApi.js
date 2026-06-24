import axios from 'axios'

// We use the existing proxy or absolute URL setup from the project
// Assuming proxy is set up in Vite to route /api to Laravel
const api = axios.create({
  baseURL: '/api/public',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }
})

export const fetchGalleryPage = async ({ category = 'All', cursor = '' }) => {
  const response = await api.get('/gallery', {
    params: { category, cursor }
  })
  return response.data
}

export const fetchCategories = async () => {
  const response = await api.get('/categories')
  return response.data?.data || []
}
