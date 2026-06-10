import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// ─── Request interceptor – attach token ───────────────────────────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('tek_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// ─── Response interceptor – handle auth errors ────────────────────────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('tek_token')
      window.location.href = '/admin/login'
    }
    return Promise.reject(error.response?.data || error)
  }
)

// ─── Contact ──────────────────────────────────────────────────────────────────
export const contactAPI = {
  submit: (data) => api.post('/contact', data),
}

// ─── Assessment ───────────────────────────────────────────────────────────────
export const assessmentAPI = {
  submit: (data) => api.post('/assessment', data),
}

// ─── Newsletter ───────────────────────────────────────────────────────────────
export const newsletterAPI = {
  subscribe: (data) => api.post('/newsletter/subscribe', data),
}

// ─── Blog ────────────────────────────────────────────────────────────────────
export const blogAPI = {
  list: (params) => api.get('/blogs', { params }),
  getBySlug: (slug) => api.get(`/blogs/${slug}`),
}

// ─── Analytics ────────────────────────────────────────────────────────────────
export const analyticsAPI = {
  pageview: (data) => api.post('/analytics/pageview', data).catch(() => {}),
}

export default api
