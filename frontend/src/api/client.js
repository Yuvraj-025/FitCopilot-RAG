import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 180000, // 180s — allows time for Gemini to respond
})

// ── Users ──────────────────────────────────────────────────────
export const createUser = (data) => api.post('/users', data)
export const getUser = (userId) => api.get(`/users/${userId}`)
export const updateProfile = (userId, data) => api.put(`/users/${userId}/profile`, data)
export const getProfile = (userId) => api.get(`/users/${userId}/profile`)

// ── Chat ───────────────────────────────────────────────────────
export const sendMessage = (data) => api.post('/chat', data)
export const getChatHistory = (sessionId) => api.get(`/chat/${sessionId}/history`)
export const getUserSessions = (userId) => api.get(`/chat/sessions/${userId}`)

// ── Plans ──────────────────────────────────────────────────────
export const generateWorkoutPlan = (data) => api.post('/plans/workout', data)
export const generateMealPlan = (data) => api.post('/plans/meal', data)
export const getUserPlans = (userId) => api.get(`/plans/${userId}`)

// ── Schedule ───────────────────────────────────────────────────
export const generateSchedule = (userId) => api.post('/schedule/generate', { user_id: userId })
export const getSchedule = (userId) => api.get(`/schedule/${userId}`)

export default api
