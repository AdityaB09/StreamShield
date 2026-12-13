import axios from 'axios'

export const api = axios.create({
  baseURL: (import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? 'https://streamshield.onrender.com/api' : '/api')).replace(/\/+$/, ''),
})
