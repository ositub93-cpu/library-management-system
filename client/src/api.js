import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// axios skips params whose value is undefined, so optional filters are safe to pass.
export const getBooks = (params) =>
  api.get('/books', { params }).then((res) => res.data)

export const getBook = (id) => api.get(`/books/${id}`).then((res) => res.data)

export const getGenres = () => api.get('/genres').then((res) => res.data)

export default api
