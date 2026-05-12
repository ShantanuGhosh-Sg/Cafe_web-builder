import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  timeout: 30000,
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('cafeweb_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('cafeweb_token');
      localStorage.removeItem('cafeweb_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
};

// Business
export const businessAPI = {
  get: () => API.get('/business'),
  update: (data) => API.put('/business', data),
  togglePublish: () => API.patch('/business/publish'),
};

// Menu
export const menuAPI = {
  get: () => API.get('/menu'),
  add: (data) => API.post('/menu', data),
  update: (id, data) => API.put(`/menu/${id}`, data),
  delete: (id) => API.delete(`/menu/${id}`),
  bulkUpdate: (menuItems) => API.put('/menu/bulk', { menuItems }),
};

// Site
export const siteAPI = {
  get: (username) => API.get(`/site/${username}`),
  preview: (username) => API.get(`/site/preview/${username}`),
};

// Upload
export const uploadAPI = {
  uploadImage: (formData) => API.post('/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  uploadImages: (formData) => API.post('/upload/images', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteImage: (publicId) => API.delete(`/upload/${publicId}`),
};

export default API;
