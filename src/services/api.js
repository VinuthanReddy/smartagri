import axios from 'axios';

const API_BASE = 'http://localhost:8081/api';

const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

const getStoredFarmerId = () => {
  try {
    return JSON.parse(localStorage.getItem('farmer') || 'null')?.id;
  } catch {
    return null;
  }
};

const resolveFarmerId = (farmerId) => farmerId || getStoredFarmerId();

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// Diseases
export const diseaseAPI = {
  getAll: () => api.get('/diseases'),
  getById: (id) => api.get(`/diseases/${id}`),
  getByCrop: (crop) => api.get(`/diseases/crop/${crop}`),
  getBySeverity: (severity) => api.get(`/diseases/severity/${severity}`),
  getActive: () => api.get('/diseases/active'),
  create: (data) => api.post('/diseases', data),
  update: (id, data) => api.put(`/diseases/${id}`, data),
  delete: (id) => api.delete(`/diseases/${id}`),
};

// Weather
export const weatherAPI = {
  getAll: () => api.get('/weather'),
  getByDistrict: (district) => api.get(`/weather/district/${district}`),
  getLatest: (district) => api.get(`/weather/district/${district}/latest`),
  create: (data) => api.post('/weather', data),
  update: (id, data) => api.put(`/weather/${id}`, data),
  delete: (id) => api.delete(`/weather/${id}`),
};

// Soil
export const soilAPI = {
  getAll: () => api.get('/soil'),
  getById: (id) => api.get(`/soil/${id}`),
  getByFarmer: (farmerId) => api.get(`/soil/farmer/${farmerId}`),
  create: (data) => api.post('/soil', data),
  update: (id, data) => api.put(`/soil/${id}`, data),
  delete: (id) => api.delete(`/soil/${id}`),
};

// Market
export const marketAPI = {
  getAll: () => api.get('/market'),
  getByCrop: (crop) => api.get(`/market/crop/${crop}`),
  getByDistrict: (district) => api.get(`/market/district/${district}`),
  create: (data) => api.post('/market', data),
  update: (id, data) => api.put(`/market/${id}`, data),
  delete: (id) => api.delete(`/market/${id}`),
};

// Irrigation
export const irrigationAPI = {
  getAll: () => api.get('/irrigation'),
  getByFarmer: (farmerId) => api.get(`/irrigation/farmer/${farmerId}`),
  getPending: (farmerId) => api.get(`/irrigation/farmer/${farmerId}/pending`),
  create: (data) => api.post('/irrigation', data),
  update: (id, data) => api.put(`/irrigation/${id}`, data),
  delete: (id) => api.delete(`/irrigation/${id}`),
};

// Consultations
export const consultationAPI = {
  getAll: () => api.get('/consultations'),
  getByFarmer: (farmerId) => api.get(`/consultations/farmer/${farmerId}`),
  getPending: () => api.get('/consultations/pending'),
  create: (data) => api.post('/consultations', data),
  respond: (id, data) => api.put(`/consultations/${id}/respond`, data),
  update: (id, data) => api.put(`/consultations/${id}`, data),
  delete: (id) => api.delete(`/consultations/${id}`),
};

// Crops
export const cropAPI = {
  getAll: () => api.get('/crops'),
  getById: (id) => api.get(`/crops/${id}`),
  getByFarmer: (farmerId) => api.get(`/crops/farmer/${farmerId}`),
  getByStatus: (status) => api.get(`/crops/status/${status}`),
  getBySeason: (season) => api.get(`/crops/season/${season}`),
  create: (data) => api.post('/crops', data),
  update: (id, data) => api.put(`/crops/${id}`, data),
  delete: (id) => api.delete(`/crops/${id}`),
};

// Inventory
export const inventoryAPI = {
  getAll: () => api.get('/inventory'),
  getById: (id) => api.get(`/inventory/${id}`),
  getByFarmer: (farmerId) => api.get(`/inventory/farmer/${farmerId}`),
  getByCategory: (category) => api.get(`/inventory/category/${category}`),
  getLowStock: (farmerId) => api.get(`/inventory/farmer/${farmerId}/low-stock`),
  create: (data) => api.post('/inventory', data),
  update: (id, data) => api.put(`/inventory/${id}`, data),
  recordUsage: (id, data) => api.post(`/inventory/${id}/use`, data),
  delete: (id) => api.delete(`/inventory/${id}`),
};

// Farmers
export const farmerAPI = {
  getAll: () => api.get('/farmers'),
  getById: (id) => api.get(`/farmers/${id}`),
  update: (id, data) => api.put(`/farmers/${id}`, data),
  delete: (id) => api.delete(`/farmers/${id}`),
};

// Farm Plots
export const plotAPI = {
  getAll: () => {
    const farmerId = resolveFarmerId();
    return api.get(`/farmers/${farmerId}/plots`);
  },
  getByFarmer: (farmerId) => api.get(`/farmers/${farmerId}/plots`),
  create: (data) => api.post(`/farmers/${resolveFarmerId(data?.farmerId)}/plots`, data),
  update: (id, data) => api.put(`/farmers/plots/${id}`, data),
  delete: (id) => api.delete(`/farmers/plots/${id}`),
};

// Transactions
export const transactionAPI = {
  getAll: () => {
    const farmerId = resolveFarmerId();
    return api.get(`/farmers/${farmerId}/transactions`);
  },
  getByFarmer: (farmerId) => api.get(`/farmers/${farmerId}/transactions`),
  getSummary: (farmerId) => api.get(`/farmers/${resolveFarmerId(farmerId)}/transactions/summary`),
  create: (data) => api.post(`/farmers/${resolveFarmerId(data?.farmerId)}/transactions`, data),
  update: (id, data) => api.put(`/farmers/transactions/${id}`, data),
  delete: (id) => api.delete(`/farmers/transactions/${id}`),
};

export default api;
