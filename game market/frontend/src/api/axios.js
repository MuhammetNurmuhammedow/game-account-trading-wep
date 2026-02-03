import axios from 'axios'

const API_BASE = '/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

// Her isteğe JWT token header olarak ekle
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (err) => Promise.reject(err)
)

// 401'de token temizle ve login'e yönlendir
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
}

// Listings
export const listingsAPI = {
  list: () => api.get('/listings'),
  getById: (id) => api.get(`/listings/${id}`),
  create: (formData) => api.post('/listings', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  buy: (id) => api.post(`/listings/${id}/buy`),
  myListings: () => api.get('/listings/my'),
}

// Orders (UC yükleme talepleri)
export const ordersAPI = {
  createUC: (data) => api.post('/orders/uc', data),
  myOrders: () => api.get('/orders/my'),
}

// Admin
export const adminAPI = {
  orders: (params) => api.get('/admin/orders', { params }),
  updateOrder: (id, data) => api.patch(`/admin/orders/${id}`, data),
  users: () => api.get('/admin/users'),
  updateUserBalance: (id, balance) => api.patch(`/admin/users/${id}/balance`, { balance }),
  pendingListings: () => api.get('/admin/listings/pending'),
  approveListing: (id) => api.patch(`/admin/listings/${id}/approve`),
  rejectListing: (id) => api.patch(`/admin/listings/${id}/reject`),
}

export default api
