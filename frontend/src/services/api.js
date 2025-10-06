import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/api/auth/register', userData),
  login: (userData) => api.post('/api/auth/login', userData),
  getCurrentUser: () => api.get('/api/auth/me'),
};

// Skills API
export const skillsAPI = {
  getAll: () => api.get('/api/skills'),
  getById: (id) => api.get(`/api/skills/${id}`),
  create: (skillData) => api.post('/api/skills', skillData),
  update: (id, skillData) => api.put(`/api/skills/${id}`, skillData),
  delete: (id) => api.delete(`/api/skills/${id}`),
};

// User Skills API
export const userSkillsAPI = {
  getUserSkills: (userId) => api.get(`/api/users/${userId}/skills`),
  addUserSkill: (userId, skillData) => api.post(`/api/users/${userId}/skills`, skillData),
  addXP: (userId, skillId, xp) => api.post(`/api/users/${userId}/skills/${skillId}/xp`, { xp }),
};

// Quests API
export const questsAPI = {
  getAll: (userId) => api.get(`/api/quests?user_id=${userId}`),
  create: (questData) => api.post('/api/quests', questData),
  assignToUser: (userId, questId) => api.post(`/api/users/${userId}/quests`, { quest_id: questId }),
  complete: (userId, questId) => api.put(`/api/users/${userId}/quests/${questId}/complete`),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/api/dashboard'),
};

export default api;
