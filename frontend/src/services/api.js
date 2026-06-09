import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Survey submission
export const submitSurvey = (data) => api.post('/survey/submit', data);

// Admin auth
export const adminLogin = (credentials) => api.post('/auth/login', credentials);
export const getAdminProfile = () => api.get('/auth/me');

// Admin responses
export const getAllResponses = () => api.get('/admin/responses');
export const getResponseById = (id) => api.get(`/admin/responses/${id}`);
export const deleteResponse = (id) => api.delete(`/admin/responses/${id}`);
export const filterResponses = (params) => api.get('/admin/responses/filter', { params });

// Analytics
export const getAnalyticsData = () => api.get('/analytics/data');

// Export
export const exportCSV = () => api.get('/export/csv', { responseType: 'blob' });
export const exportDOCX = () => api.get('/export/docx', { responseType: 'blob' });
export const exportPDF = () => api.get('/export/pdf', { responseType: 'blob' });

export default api;