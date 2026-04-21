import axios from 'axios';

const BASE_URL = 'https://t4e-testserver.onrender.com/api';

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
});

// Store token in localStorage
let authToken = localStorage.getItem('authToken');

// Add interceptor to attach token to all requests
api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

/**
 * Step 1: Authenticate and get token
 * @param {string} studentId - Student's register number
 * @param {string} password - Student's password
 */
export const getToken = async (studentId, password) => {
  try {
    const response = await axios.post(`${BASE_URL}/public/token`, {
      studentId,
      password,
    });
    authToken = response.data.token;
    localStorage.setItem('authToken', authToken);
    return response.data.token;
  } catch (error) {
    console.error('Token fetch failed:', error);
    throw error;
  }
};

/**
 * Step 2: Fetch dataset using authenticated token
 */
export const getDataset = async () => {
  try {
    const response = await api.get('/private/data');
    return response.data;
  } catch (error) {
    console.error('Dataset fetch failed:', error);
    throw error;
  }
};

export default api;
