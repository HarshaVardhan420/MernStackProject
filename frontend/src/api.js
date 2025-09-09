import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/', // 🔁 Change this if your backend runs elsewhere
  headers: {
    'Content-Type': 'application/json'
  }
});

// ✅ Attach token automatically for protected routes (optional)
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// --- API functions ---
// Manager Auth
export const registerManager = (data) => API.post('/manager/register', data);
export const loginManager = (data) => API.post('/manager/login', data);

// Farmers
export const addFarmer = (data) => API.post('/manager/add-farmer', data); // Requires token
export const getAllFarmers = () => API.get('/farmers');
export const getFarmerById = (id) => API.get(`/farmer/${id}`);
export const updateFarmer = (id, data) => API.put(`/farmer/${id}`, data);
export const deleteFarmer = (id) => API.delete(`/farmer/${id}`);

// You can export API instance if needed directly
export default API;
